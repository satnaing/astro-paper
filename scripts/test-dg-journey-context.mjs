import assert from "node:assert/strict";

import {
  resolveJourneyContext,
  persistJourneyContext,
  earliestJourneyStep,
} from "../src/lib/diagnosticsguides/journeyContext.mjs";

const values = new Map();

const storage = {
  getItem: key => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, value),
  removeItem: key => values.delete(key),
};

const resolve = query =>
  resolveJourneyContext(
    new URLSearchParams(query),
    storage
  );

const empty = {
  zone: "",
  area: "",
  category: "",
  issue: "",
};

assert.deepEqual(resolve(""), empty);

const previous = {
  zone: "quick-help",
  area: "phones",
  category: "battery",
  issue: "charging",
};

persistJourneyContext(storage, previous);

assert.deepEqual(resolve(""), previous);

assert.deepEqual(
  resolve("zone=read-learn&area=phones"),
  {
    ...empty,
    zone: "read-learn",
    area: "phones",
  }
);

assert.deepEqual(
  resolve("zone=quick-help&area=phones"),
  {
    ...empty,
    zone: "quick-help",
    area: "phones",
  }
);

assert.deepEqual(
  resolve("dg-zone=watch-learn&dg-area=tablets"),
  {
    ...empty,
    zone: "watch-learn",
    area: "tablets",
  }
);

assert.deepEqual(resolve("zone="), empty);

assert.equal(
  resolve("zone=read-learn&dg-zone=quick-help").zone,
  "read-learn"
);

assert.deepEqual(
  resolveJourneyContext(
    new URLSearchParams("zone=build-skills"),
    undefined
  ),
  {
    ...empty,
    zone: "build-skills",
  }
);

persistJourneyContext(storage, {
  zone: "read-learn",
  area: "phones",
});

assert.deepEqual(resolve(""), {
  ...empty,
  zone: "read-learn",
  area: "phones",
});

assert.equal(earliestJourneyStep({}), 1);

assert.equal(
  earliestJourneyStep({ zone: true }),
  2
);

assert.equal(
  earliestJourneyStep({
    zone: true,
    area: true,
  }),
  3
);

assert.equal(
  earliestJourneyStep({
    zone: true,
    area: true,
    category: true,
  }),
  4
);

assert.equal(
  earliestJourneyStep({
    zone: true,
    area: true,
    category: true,
    issue: true,
  }),
  5
);
