export const JOURNEY_KEYS = ["zone", "area", "category", "issue"];

export function resolveJourneyContext(params, storage) {
  const explicit = JOURNEY_KEYS.some(
    key => params.has(key) || params.has(`dg-${key}`)
  );

  return Object.fromEntries(
    JOURNEY_KEYS.map(key => {
      const requested = params.get(key) ?? params.get(`dg-${key}`);

      if (explicit) {
        return [key, requested ?? ""];
      }

      try {
        return [key, storage?.getItem(`onocra-dg-${key}`) || ""];
      } catch {
        return [key, ""];
      }
    })
  );
}

export function persistJourneyContext(storage, context) {
  try {
    let complete = true;

    for (const key of JOURNEY_KEYS) {
      const value = context[key];

      if (!value) complete = false;

      if (complete) {
        storage?.setItem(`onocra-dg-${key}`, value);
      } else {
        storage?.removeItem(`onocra-dg-${key}`);
      }
    }

    return true;
  } catch {
    return false;
  }
}

export function earliestJourneyStep(validity) {
  const missing = JOURNEY_KEYS.findIndex(key => validity[key] !== true);

  return missing === -1 ? 5 : missing + 1;
}
