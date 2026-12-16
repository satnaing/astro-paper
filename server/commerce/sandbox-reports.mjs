// COM-03: fixed, local read-only reports. No Pages route, D1 binding, credentials,
// account authentication or payment provider adapter exists in this batch.
function all(db, sql, ...params) {
  const statement = db.prepare(sql);
  statement.setReadBigInts(true);
  return statement.all(...params).map(row =>
    Object.fromEntries(
      Object.entries(row).map(([key, value]) => [
        key,
        typeof value === "bigint" ? value.toString() : value,
      ])
    )
  );
}

function timestamp(value) {
  try {
    return (
      typeof value === "string" &&
      new Date(value).toISOString() === value
    );
  } catch {
    return false;
  }
}

export function sandboxReports(db, { start, end }) {
  if (!timestamp(start) || !timestamp(end) || start >= end) {
    throw new TypeError("Use a valid half-open UTC reporting period");
  }
  const identity = all(
    db,
    "SELECT purpose, schema_version FROM commerce_sandbox_identity"
  );
  if (
    identity.length !== 1 ||
    identity[0].purpose !== "COM-03-SYNTHETIC-ONLY" ||
    identity[0].schema_version !== "1"
  ) {
    throw new Error("Not the COM-03 synthetic ledger");
  }

  // All amounts remain exact signed decimal strings in integer minor units.
  // No consolidation, conversion or sum across unlike currencies/accounts.
  const clearing = all(
    db,
    `SELECT account_id, currency, account_code,
      SUM(CASE WHEN occurred_at < ? THEN debit_minor - credit_minor ELSE 0 END) AS opening_minor,
      SUM(CASE WHEN occurred_at >= ? THEN debit_minor ELSE 0 END) AS debits_minor,
      SUM(CASE WHEN occurred_at >= ? THEN credit_minor ELSE 0 END) AS credits_minor,
      SUM(debit_minor - credit_minor) AS closing_minor
    FROM commerce_journal_lines WHERE occurred_at < ?
    GROUP BY account_id, currency, account_code
    ORDER BY account_id, currency, account_code`,
    start, start, start, end
  );

  const salesBySku = all(
    db,
    `SELECT o.account_id, o.market, o.currency, o.sku,
      SUM(CASE WHEN e.kind = 'capture' THEN 1 ELSE 0 END) AS captures,
      SUM(CASE WHEN e.kind = 'capture' THEN e.amount_minor ELSE 0 END) AS gross_minor,
      SUM(CASE WHEN e.kind = 'capture' THEN e.tax_minor ELSE 0 END) AS tax_minor,
      SUM(CASE WHEN e.kind = 'capture' THEN o.discount_minor ELSE 0 END) AS discount_minor,
      SUM(CASE WHEN e.kind = 'refund' THEN e.amount_minor ELSE 0 END) AS refunds_minor,
      SUM(CASE WHEN e.kind = 'refund' THEN e.tax_minor ELSE 0 END) AS refund_tax_minor,
      SUM(CASE WHEN e.kind = 'fee' THEN e.amount_minor WHEN e.kind = 'fee-reversal' THEN -e.amount_minor ELSE 0 END) AS fees_minor,
      SUM(CASE WHEN e.kind = 'chargeback-debit' THEN e.amount_minor WHEN e.kind = 'chargeback-recovery' THEN -e.amount_minor ELSE 0 END) AS dispute_debits_net_minor
    FROM commerce_events e JOIN commerce_orders o ON o.order_id = e.order_id
    WHERE e.occurred_at >= ? AND e.occurred_at < ?
    GROUP BY o.account_id, o.market, o.currency, o.sku
    ORDER BY o.account_id, o.market, o.currency, o.sku`,
    start, end
  );

  const providerMovement = all(
    db,
    `SELECT account_id, currency, kind, COUNT(*) AS event_count,
      SUM(amount_minor) AS amount_minor, SUM(tax_minor) AS tax_minor
    FROM commerce_events WHERE occurred_at >= ? AND occurred_at < ?
    GROUP BY account_id, currency, kind ORDER BY account_id, currency, kind`,
    start, end
  );

  // These are full-history current-state registers, not historical as-of
  // snapshots. They are deliberately separate from the movement period.
  return {
    mode: "synthetic-only",
    period: { start, end, basis: "occurred-at", endExclusive: true },
    clearing,
    salesBySku,
    providerMovement,
    currentState: {
      orders: all(db, "SELECT * FROM commerce_order_register ORDER BY order_id"),
      statement: all(db, "SELECT * FROM commerce_statement_reconciliation ORDER BY account_id, kind, transaction_ref"),
      payouts: all(db, "SELECT * FROM commerce_payout_reconciliation ORDER BY account_id, payout_event_id"),
      unlinkedBank: all(db, "SELECT * FROM commerce_unlinked_bank_receipts ORDER BY receipt_id"),
      unbalancedJournals: all(db, "SELECT * FROM commerce_journal_balance WHERE difference_minor <> 0 ORDER BY event_id"),
      audit: all(db, "SELECT * FROM commerce_audit_register ORDER BY recorded_at, entity, entity_id"),
    },
  };
}
