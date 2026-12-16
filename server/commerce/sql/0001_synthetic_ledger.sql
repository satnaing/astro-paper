-- COM-03: isolated synthetic-only SQLite schema candidate for later D1 review.
-- Not in a deployed migration directory. Do not apply to an existing database.
PRAGMA foreign_keys = ON;
PRAGMA recursive_triggers = ON;

CREATE TABLE commerce_sandbox_identity (
  purpose TEXT PRIMARY KEY CHECK (purpose = 'COM-03-SYNTHETIC-ONLY'),
  schema_version INTEGER NOT NULL CHECK (schema_version = 1)
) STRICT;
INSERT INTO commerce_sandbox_identity VALUES ('COM-03-SYNTHETIC-ONLY', 1);

CREATE TABLE commerce_accounts (
  account_id TEXT PRIMARY KEY CHECK (account_id GLOB 'TEST-*' AND length(account_id) > 5),
  provider_name TEXT NOT NULL CHECK (provider_name GLOB 'TEST-*'),
  environment TEXT NOT NULL CHECK (environment = 'synthetic')
) STRICT;

-- One immutable, single-SKU, one-time order snapshot. Taxes are provided as
-- separate synthetic amounts, not calculated or interpreted by this schema.
CREATE TABLE commerce_orders (
  order_id TEXT PRIMARY KEY CHECK (order_id GLOB 'TEST-*' AND length(order_id) > 5),
  account_id TEXT NOT NULL REFERENCES commerce_accounts(account_id),
  sku TEXT NOT NULL CHECK (sku GLOB 'TEST-*'),
  product_version INTEGER NOT NULL CHECK (product_version > 0),
  price_version INTEGER NOT NULL CHECK (price_version > 0),
  market TEXT NOT NULL,
  currency TEXT NOT NULL CHECK (
    (market = 'US' AND currency = 'USD') OR
    (market = 'UK' AND currency = 'GBP') OR
    (market = 'DE' AND currency = 'EUR')
  ),
  subtotal_minor INTEGER NOT NULL CHECK (subtotal_minor BETWEEN 1 AND 1000000000),
  discount_minor INTEGER NOT NULL CHECK (discount_minor BETWEEN 0 AND subtotal_minor),
  tax_minor INTEGER NOT NULL CHECK (tax_minor BETWEEN 0 AND 1000000000),
  gross_minor INTEGER NOT NULL CHECK (
    gross_minor BETWEEN 1 AND 1000000000 AND
    gross_minor = subtotal_minor - discount_minor + tax_minor
  ),
  terms_version TEXT NOT NULL CHECK (terms_version GLOB 'TEST-*'),
  refund_policy_version TEXT NOT NULL CHECK (refund_policy_version GLOB 'TEST-*'),
  created_at TEXT NOT NULL CHECK (strftime('%Y-%m-%dT%H:%M:%fZ', created_at) IS created_at),
  actor TEXT NOT NULL CHECK (actor GLOB 'TEST-*')
) STRICT;

-- Independent bank observations. A claimed payout reference may be missing
-- or wrong; the observation is retained rather than silently corrected.
CREATE TABLE commerce_bank_receipts (
  receipt_id TEXT PRIMARY KEY CHECK (receipt_id GLOB 'TEST-*' AND length(receipt_id) > 5),
  account_id TEXT NOT NULL REFERENCES commerce_accounts(account_id),
  bank_reference TEXT NOT NULL UNIQUE CHECK (bank_reference GLOB 'TEST-*'),
  payout_reference TEXT CHECK (payout_reference IS NULL OR payout_reference GLOB 'TEST-*'),
  currency TEXT NOT NULL CHECK (currency IN ('USD', 'GBP', 'EUR')),
  amount_minor INTEGER NOT NULL CHECK (amount_minor BETWEEN 1 AND 1000000000),
  received_at TEXT NOT NULL CHECK (strftime('%Y-%m-%dT%H:%M:%fZ', received_at) IS received_at),
  recorded_at TEXT NOT NULL CHECK (strftime('%Y-%m-%dT%H:%M:%fZ', recorded_at) IS recorded_at AND recorded_at >= received_at),
  actor TEXT NOT NULL CHECK (actor GLOB 'TEST-*')
) STRICT;

-- Durable normalized statement facts. These are not verified provider
-- messages; synthetic imports intentionally may differ from ledger events.
CREATE TABLE commerce_statement_lines (
  line_id TEXT PRIMARY KEY CHECK (line_id GLOB 'TEST-*' AND length(line_id) > 5),
  account_id TEXT NOT NULL REFERENCES commerce_accounts(account_id),
  kind TEXT NOT NULL CHECK (kind IN (
    'capture', 'refund', 'fee', 'fee-reversal', 'chargeback-debit',
    'chargeback-recovery', 'payout'
  )),
  transaction_ref TEXT NOT NULL CHECK (transaction_ref GLOB 'TEST-*'),
  currency TEXT NOT NULL CHECK (currency IN ('USD', 'GBP', 'EUR')),
  amount_minor INTEGER NOT NULL CHECK (amount_minor BETWEEN 1 AND 1000000000),
  tax_minor INTEGER NOT NULL CHECK (tax_minor BETWEEN 0 AND amount_minor),
  statement_at TEXT NOT NULL CHECK (strftime('%Y-%m-%dT%H:%M:%fZ', statement_at) IS statement_at),
  recorded_at TEXT NOT NULL CHECK (strftime('%Y-%m-%dT%H:%M:%fZ', recorded_at) IS recorded_at AND recorded_at >= statement_at),
  actor TEXT NOT NULL CHECK (actor GLOB 'TEST-*'),
  UNIQUE (account_id, kind, transaction_ref)
) STRICT;

-- One immutable event = one balanced operational journal in the view below.
-- The composite uniqueness guards replay of different event IDs for the same
-- economic transaction. Raw webhook authenticity is outside COM-03.
CREATE TABLE commerce_events (
  event_id TEXT PRIMARY KEY CHECK (event_id GLOB 'TEST-*' AND length(event_id) > 5),
  account_id TEXT NOT NULL REFERENCES commerce_accounts(account_id),
  kind TEXT NOT NULL CHECK (kind IN (
    'capture', 'refund', 'fee', 'fee-reversal', 'chargeback-debit',
    'chargeback-recovery', 'payout', 'bank-confirm'
  )),
  transaction_ref TEXT NOT NULL CHECK (transaction_ref GLOB 'TEST-*'),
  currency TEXT NOT NULL CHECK (currency IN ('USD', 'GBP', 'EUR')),
  order_id TEXT REFERENCES commerce_orders(order_id),
  related_event_id TEXT REFERENCES commerce_events(event_id),
  bank_receipt_id TEXT REFERENCES commerce_bank_receipts(receipt_id),
  amount_minor INTEGER NOT NULL CHECK (amount_minor BETWEEN 1 AND 1000000000),
  tax_minor INTEGER NOT NULL CHECK (
    tax_minor BETWEEN 0 AND amount_minor AND
    (kind IN ('capture', 'refund') OR tax_minor = 0)
  ),
  occurred_at TEXT NOT NULL CHECK (strftime('%Y-%m-%dT%H:%M:%fZ', occurred_at) IS occurred_at),
  recorded_at TEXT NOT NULL CHECK (
    strftime('%Y-%m-%dT%H:%M:%fZ', recorded_at) IS recorded_at AND recorded_at >= occurred_at
  ),
  actor TEXT NOT NULL CHECK (actor GLOB 'TEST-*'),
  reason TEXT NOT NULL CHECK (length(trim(reason)) BETWEEN 1 AND 300),
  UNIQUE (account_id, kind, transaction_ref),
  CHECK (
    (kind = 'capture' AND order_id IS NOT NULL AND related_event_id IS NULL AND bank_receipt_id IS NULL)
    OR (kind IN ('refund', 'chargeback-debit', 'chargeback-recovery') AND order_id IS NOT NULL AND related_event_id IS NOT NULL AND bank_receipt_id IS NULL)
    OR (kind = 'fee' AND related_event_id IS NULL AND bank_receipt_id IS NULL)
    OR (kind = 'fee-reversal' AND related_event_id IS NOT NULL AND bank_receipt_id IS NULL)
    OR (kind = 'payout' AND order_id IS NULL AND related_event_id IS NULL AND bank_receipt_id IS NULL)
    OR (kind = 'bank-confirm' AND order_id IS NULL AND related_event_id IS NOT NULL AND bank_receipt_id IS NOT NULL)
  )
) STRICT;
CREATE UNIQUE INDEX commerce_one_capture ON commerce_events(order_id) WHERE kind = 'capture';
CREATE UNIQUE INDEX commerce_one_bank_confirmation ON commerce_events(related_event_id) WHERE kind = 'bank-confirm';
CREATE UNIQUE INDEX commerce_one_receipt_confirmation ON commerce_events(bank_receipt_id) WHERE kind = 'bank-confirm';
CREATE INDEX commerce_event_period ON commerce_events(account_id, currency, occurred_at);
CREATE INDEX commerce_event_related ON commerce_events(related_event_id, kind);
CREATE INDEX commerce_event_order ON commerce_events(order_id, kind);
CREATE INDEX commerce_bank_payout ON commerce_bank_receipts(account_id, payout_reference);

CREATE TRIGGER commerce_validate_event BEFORE INSERT ON commerce_events
BEGIN

  SELECT RAISE(ABORT, 'duplicate commerce event or economic reference')
    WHERE EXISTS (
      SELECT 1 FROM commerce_events e WHERE e.event_id = NEW.event_id
        OR (e.account_id = NEW.account_id AND e.kind = NEW.kind AND e.transaction_ref = NEW.transaction_ref)
        OR (NEW.kind = 'capture' AND e.kind = 'capture' AND e.order_id = NEW.order_id)
        OR (NEW.kind = 'bank-confirm' AND e.kind = 'bank-confirm' AND
          (e.related_event_id = NEW.related_event_id OR e.bank_receipt_id = NEW.bank_receipt_id))
    );
  -- Even with foreign keys disabled accidentally, key matching is checked.
  SELECT RAISE(ABORT, 'unknown synthetic account')
    WHERE NOT EXISTS (SELECT 1 FROM commerce_accounts a WHERE a.account_id = NEW.account_id);
  SELECT RAISE(ABORT, 'inconsistent order snapshot')
    WHERE NEW.order_id IS NOT NULL AND NOT EXISTS (
      SELECT 1 FROM commerce_orders o WHERE o.order_id = NEW.order_id
        AND o.account_id = NEW.account_id AND o.currency = NEW.currency
        AND o.created_at <= NEW.occurred_at
    );
  SELECT RAISE(ABORT, 'capture does not match order total and tax')
    WHERE NEW.kind = 'capture' AND NOT EXISTS (
      SELECT 1 FROM commerce_orders o WHERE o.order_id = NEW.order_id
        AND o.gross_minor = NEW.amount_minor AND o.tax_minor = NEW.tax_minor
    );
  SELECT RAISE(ABORT, 'related event does not match account, currency, order, kind or time')
    WHERE NEW.related_event_id IS NOT NULL AND NOT EXISTS (
      SELECT 1 FROM commerce_events e WHERE e.event_id = NEW.related_event_id
        AND e.account_id = NEW.account_id AND e.currency = NEW.currency
        AND e.order_id IS NEW.order_id
        AND e.occurred_at <= NEW.occurred_at
        AND e.recorded_at <= NEW.recorded_at
        AND e.kind = CASE NEW.kind
          WHEN 'refund' THEN 'capture'
          WHEN 'chargeback-debit' THEN 'capture'
          WHEN 'chargeback-recovery' THEN 'chargeback-debit'
          WHEN 'fee-reversal' THEN 'fee'
          WHEN 'bank-confirm' THEN 'payout'
        END
    );
  -- Refund both gross and tax/net components separately; cannot refund more
  -- than the original amount. No assumptions about statutory entitlement.
  SELECT RAISE(ABORT, 'refund exceeds capture or tax/net component')
    WHERE NEW.kind = 'refund' AND EXISTS (
      SELECT 1 FROM commerce_events e WHERE e.event_id = NEW.related_event_id AND (
        NEW.amount_minor + COALESCE((
          SELECT SUM(r.amount_minor) FROM commerce_events r
          WHERE r.kind = 'refund' AND r.related_event_id = e.event_id
        ), 0) > e.amount_minor
        OR NEW.tax_minor + COALESCE((
          SELECT SUM(r.tax_minor) FROM commerce_events r
          WHERE r.kind = 'refund' AND r.related_event_id = e.event_id
        ), 0) > e.tax_minor
        OR NEW.amount_minor - NEW.tax_minor + COALESCE((
          SELECT SUM(r.amount_minor - r.tax_minor) FROM commerce_events r
          WHERE r.kind = 'refund' AND r.related_event_id = e.event_id
        ), 0) > e.amount_minor - e.tax_minor
      )
    );
  SELECT RAISE(ABORT, 'reversal exceeds original debit')
    WHERE NEW.kind IN ('fee-reversal', 'chargeback-recovery') AND EXISTS (
      SELECT 1 FROM commerce_events e WHERE e.event_id = NEW.related_event_id
      AND NEW.amount_minor + COALESCE((
        SELECT SUM(r.amount_minor) FROM commerce_events r
        WHERE r.kind = NEW.kind AND r.related_event_id = e.event_id
      ), 0) > e.amount_minor
    );
  -- A bank confirmation requires exactly one matching observation, not
  -- merely a buyer redirect or a payout notification. FX/fees/partial or
  -- multiple bank receipts are exceptions, never guessed.
  SELECT RAISE(ABORT, 'bank confirmation requires one exact same-currency receipt')
    WHERE NEW.kind = 'bank-confirm' AND NOT EXISTS (
      SELECT 1 FROM commerce_events p JOIN commerce_bank_receipts b
        ON b.receipt_id = NEW.bank_receipt_id
      WHERE p.event_id = NEW.related_event_id
        AND p.amount_minor = NEW.amount_minor
        AND b.account_id = NEW.account_id AND b.currency = NEW.currency
        AND b.payout_reference = p.transaction_ref
        AND b.amount_minor = NEW.amount_minor
        AND b.received_at >= p.occurred_at AND b.received_at = NEW.occurred_at
        AND b.recorded_at <= NEW.recorded_at
        AND (SELECT COUNT(*) FROM commerce_bank_receipts x
          WHERE x.account_id = p.account_id AND x.payout_reference = p.transaction_ref) = 1
    );
END;

-- Operational control accounts, not a statutory revenue/tax ledger.
-- Each movement is derived from immutable events; no unbalanced manual
-- journals, edits or destructive reversals are possible through these views.
CREATE VIEW commerce_journal_lines AS
SELECT event_id, account_id, currency, occurred_at, 'provider-clearing' AS account_code,
  CASE WHEN kind IN ('capture', 'fee-reversal', 'chargeback-recovery') THEN amount_minor ELSE 0 END AS debit_minor,
  CASE WHEN kind IN ('refund', 'fee', 'chargeback-debit', 'payout') THEN amount_minor ELSE 0 END AS credit_minor
FROM commerce_events WHERE kind <> 'bank-confirm'
UNION ALL
SELECT event_id, account_id, currency, occurred_at, 'sales-clearing',
  CASE WHEN kind = 'refund' THEN amount_minor - tax_minor ELSE 0 END,
  CASE WHEN kind = 'capture' THEN amount_minor - tax_minor ELSE 0 END
FROM commerce_events WHERE kind IN ('capture', 'refund') AND amount_minor > tax_minor
UNION ALL
SELECT event_id, account_id, currency, occurred_at, 'tax-clearing',
  CASE WHEN kind = 'refund' THEN tax_minor ELSE 0 END,
  CASE WHEN kind = 'capture' THEN tax_minor ELSE 0 END
FROM commerce_events WHERE kind IN ('capture', 'refund') AND tax_minor > 0
UNION ALL
SELECT event_id, account_id, currency, occurred_at, 'provider-fee-clearing',
  CASE WHEN kind = 'fee' THEN amount_minor ELSE 0 END,
  CASE WHEN kind = 'fee-reversal' THEN amount_minor ELSE 0 END
FROM commerce_events WHERE kind IN ('fee', 'fee-reversal')
UNION ALL
SELECT event_id, account_id, currency, occurred_at, 'dispute-clearing',
  CASE WHEN kind = 'chargeback-debit' THEN amount_minor ELSE 0 END,
  CASE WHEN kind = 'chargeback-recovery' THEN amount_minor ELSE 0 END
FROM commerce_events WHERE kind IN ('chargeback-debit', 'chargeback-recovery')
UNION ALL
SELECT event_id, account_id, currency, occurred_at, 'bank-in-transit',
  CASE WHEN kind = 'payout' THEN amount_minor ELSE 0 END,
  CASE WHEN kind = 'bank-confirm' THEN amount_minor ELSE 0 END
FROM commerce_events WHERE kind IN ('payout', 'bank-confirm')
UNION ALL
SELECT event_id, account_id, currency, occurred_at, 'bank-clearing', amount_minor, 0
FROM commerce_events WHERE kind = 'bank-confirm';

CREATE VIEW commerce_journal_balance AS
SELECT event_id, account_id, currency, SUM(debit_minor) AS debits_minor,
  SUM(credit_minor) AS credits_minor, SUM(debit_minor - credit_minor) AS difference_minor
FROM commerce_journal_lines GROUP BY event_id, account_id, currency;

CREATE VIEW commerce_order_register AS
WITH totals AS (
  SELECT order_id,
    SUM(CASE WHEN kind = 'capture' THEN amount_minor ELSE 0 END) AS captured_minor,
    SUM(CASE WHEN kind = 'capture' THEN tax_minor ELSE 0 END) AS captured_tax_minor,
    SUM(CASE WHEN kind = 'refund' THEN amount_minor ELSE 0 END) AS refunded_minor,
    SUM(CASE WHEN kind = 'refund' THEN tax_minor ELSE 0 END) AS refunded_tax_minor,
    SUM(CASE WHEN kind = 'fee' THEN amount_minor WHEN kind = 'fee-reversal' THEN -amount_minor ELSE 0 END) AS fees_minor,
    SUM(CASE WHEN kind = 'chargeback-debit' THEN amount_minor WHEN kind = 'chargeback-recovery' THEN -amount_minor ELSE 0 END) AS disputed_minor
  FROM commerce_events WHERE order_id IS NOT NULL GROUP BY order_id
)
SELECT o.*, COALESCE(t.captured_minor, 0) AS captured_minor,
  COALESCE(t.captured_tax_minor, 0) AS captured_tax_minor,
  COALESCE(t.refunded_minor, 0) AS refunded_minor,
  COALESCE(t.refunded_tax_minor, 0) AS refunded_tax_minor,
  COALESCE(t.fees_minor, 0) AS fees_minor,
  COALESCE(t.disputed_minor, 0) AS disputed_minor,
  CASE
    WHEN COALESCE(t.captured_minor, 0) = 0 THEN 'pending'
    WHEN t.captured_minor = t.refunded_minor THEN 'refunded'
    WHEN t.refunded_minor > 0 THEN 'partially-refunded'
    ELSE 'captured'
  END AS payment_state,
  CASE WHEN COALESCE(t.refunded_minor, 0) + COALESCE(t.disputed_minor, 0) > COALESCE(t.captured_minor, 0)
    THEN 1 ELSE 0 END AS overlap_exception
FROM commerce_orders o LEFT JOIN totals t ON t.order_id = o.order_id;

CREATE VIEW commerce_statement_reconciliation AS
SELECT s.account_id, s.kind, s.transaction_ref, e.event_id, s.line_id,
  s.currency AS statement_currency, e.currency AS event_currency,
  s.amount_minor AS statement_minor, e.amount_minor AS event_minor,
  s.tax_minor AS statement_tax_minor, e.tax_minor AS event_tax_minor,
  CASE WHEN e.event_id IS NULL THEN 'statement-only'
    WHEN e.currency <> s.currency OR e.amount_minor <> s.amount_minor OR e.tax_minor <> s.tax_minor THEN 'mismatch'
    ELSE 'matched' END AS status
FROM commerce_statement_lines s LEFT JOIN commerce_events e
  ON e.account_id = s.account_id AND e.kind = s.kind AND e.transaction_ref = s.transaction_ref
UNION ALL
SELECT e.account_id, e.kind, e.transaction_ref, e.event_id, NULL,
  NULL, e.currency, NULL, e.amount_minor, NULL, e.tax_minor, 'ledger-only'
FROM commerce_events e WHERE e.kind <> 'bank-confirm' AND NOT EXISTS (
  SELECT 1 FROM commerce_statement_lines s
  WHERE s.account_id = e.account_id AND s.kind = e.kind AND s.transaction_ref = e.transaction_ref
);

CREATE VIEW commerce_payout_reconciliation AS
WITH receipts AS (
  SELECT account_id, payout_reference, COUNT(*) AS receipt_count, MIN(receipt_id) AS receipt_id
  FROM commerce_bank_receipts WHERE payout_reference IS NOT NULL
  GROUP BY account_id, payout_reference
)
SELECT p.event_id AS payout_event_id, p.account_id, p.transaction_ref, p.currency,
  p.amount_minor AS payout_minor, COALESCE(r.receipt_count, 0) AS receipt_count,
  CASE WHEN r.receipt_count = 1 THEN b.currency END AS receipt_currency,
  CASE WHEN r.receipt_count = 1 THEN b.amount_minor END AS receipt_minor,
  c.event_id AS confirmation_event_id,
  CASE WHEN COALESCE(r.receipt_count, 0) = 0 THEN 'awaiting-bank'
    WHEN r.receipt_count <> 1 THEN 'multiple-receipts'
    WHEN b.currency <> p.currency OR b.amount_minor <> p.amount_minor OR b.received_at < p.occurred_at THEN 'mismatch'
    WHEN c.event_id IS NULL THEN 'exact-unconfirmed'
    ELSE 'confirmed' END AS status
FROM commerce_events p
LEFT JOIN receipts r ON r.account_id = p.account_id AND r.payout_reference = p.transaction_ref
LEFT JOIN commerce_bank_receipts b ON b.receipt_id = r.receipt_id
LEFT JOIN commerce_events c ON c.kind = 'bank-confirm' AND c.related_event_id = p.event_id
WHERE p.kind = 'payout';

CREATE VIEW commerce_unlinked_bank_receipts AS
SELECT b.* FROM commerce_bank_receipts b WHERE NOT EXISTS (
  SELECT 1 FROM commerce_events p WHERE p.kind = 'payout'
    AND p.account_id = b.account_id AND p.transaction_ref = b.payout_reference
);

CREATE VIEW commerce_audit_register AS
SELECT 'order' AS entity, order_id AS entity_id, account_id, actor, created_at AS recorded_at, 'snapshot' AS action FROM commerce_orders
UNION ALL
SELECT 'event', event_id, account_id, actor, recorded_at, kind FROM commerce_events
UNION ALL
SELECT 'statement-line', line_id, account_id, actor, recorded_at, 'observed' FROM commerce_statement_lines
UNION ALL
SELECT 'bank-receipt', receipt_id, account_id, actor, recorded_at, 'observed' FROM commerce_bank_receipts;

CREATE TRIGGER commerce_sandbox_identity_no_update BEFORE UPDATE ON commerce_sandbox_identity
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;
CREATE TRIGGER commerce_sandbox_identity_no_delete BEFORE DELETE ON commerce_sandbox_identity
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;

CREATE TRIGGER commerce_accounts_no_update BEFORE UPDATE ON commerce_accounts
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;
CREATE TRIGGER commerce_accounts_no_delete BEFORE DELETE ON commerce_accounts
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;

CREATE TRIGGER commerce_orders_no_update BEFORE UPDATE ON commerce_orders
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;
CREATE TRIGGER commerce_orders_no_delete BEFORE DELETE ON commerce_orders
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;

CREATE TRIGGER commerce_bank_receipts_no_update BEFORE UPDATE ON commerce_bank_receipts
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;
CREATE TRIGGER commerce_bank_receipts_no_delete BEFORE DELETE ON commerce_bank_receipts
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;

CREATE TRIGGER commerce_statement_lines_no_update BEFORE UPDATE ON commerce_statement_lines
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;
CREATE TRIGGER commerce_statement_lines_no_delete BEFORE DELETE ON commerce_statement_lines
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;

CREATE TRIGGER commerce_events_no_update BEFORE UPDATE ON commerce_events
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;
CREATE TRIGGER commerce_events_no_delete BEFORE DELETE ON commerce_events
BEGIN SELECT RAISE(ABORT, 'append-only commerce record'); END;

-- Explicit duplicate guards also reject INSERT OR REPLACE, independently of
-- the connection's recursive-trigger setting. Observations are never replaced.
CREATE TRIGGER commerce_accounts_no_replace BEFORE INSERT ON commerce_accounts
WHEN EXISTS (SELECT 1 FROM commerce_accounts a WHERE a.account_id = NEW.account_id)
BEGIN SELECT RAISE(ABORT, 'duplicate commerce account'); END;

CREATE TRIGGER commerce_orders_no_replace BEFORE INSERT ON commerce_orders
WHEN EXISTS (SELECT 1 FROM commerce_orders o WHERE o.order_id = NEW.order_id)
BEGIN SELECT RAISE(ABORT, 'duplicate commerce order'); END;

CREATE TRIGGER commerce_bank_receipts_no_replace BEFORE INSERT ON commerce_bank_receipts
WHEN EXISTS (SELECT 1 FROM commerce_bank_receipts b WHERE b.receipt_id = NEW.receipt_id OR b.bank_reference = NEW.bank_reference)
BEGIN SELECT RAISE(ABORT, 'duplicate bank receipt'); END;

CREATE TRIGGER commerce_statement_lines_no_replace BEFORE INSERT ON commerce_statement_lines
WHEN EXISTS (SELECT 1 FROM commerce_statement_lines s WHERE s.line_id = NEW.line_id OR
  (s.account_id = NEW.account_id AND s.kind = NEW.kind AND s.transaction_ref = NEW.transaction_ref))
BEGIN SELECT RAISE(ABORT, 'duplicate statement line'); END;

CREATE TRIGGER commerce_sandbox_identity_no_replace BEFORE INSERT ON commerce_sandbox_identity
WHEN EXISTS (SELECT 1 FROM commerce_sandbox_identity)
BEGIN SELECT RAISE(ABORT, 'duplicate sandbox identity'); END;
