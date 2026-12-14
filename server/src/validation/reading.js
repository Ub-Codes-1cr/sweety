export const SLOT_LABELS = {
  morning: 'Morning (fasting)',
  after_breakfast: 'After breakfast',
  after_lunch: 'After lunch',
  after_dinner: 'After dinner',
};

export const VALID_SLOTS = Object.keys(SLOT_LABELS);

export function isValidDateString(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return false;
  }
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function todayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function validateReading({ date, slot, value }, { existingForDate = [], excludeId = null } = {}) {
  // 1. Value required
  if (value === undefined || value === null || value === '' || typeof value === 'boolean') {
    return { field: 'value', message: 'Please enter a glucose value.' };
  }
  const num = Number(value);
  if (Number.isNaN(num)) {
    return { field: 'value', message: 'Please enter a glucose value.' };
  }

  // 2. Whole number in range 40..600
  if (!Number.isInteger(num) || num < 40 || num > 600) {
    return { field: 'value', message: 'Value must be between 40 and 600 mg/dl.' };
  }

  const others = excludeId == null
    ? existingForDate
    : existingForDate.filter((r) => r.id !== excludeId);

  // 3. Slot already used on this date
  if (others.some((r) => r.slot === slot)) {
    return {
      field: 'slot',
      message: `You already have an ${SLOT_LABELS[slot]} reading for this date.`,
    };
  }

  // 4. Four readings already recorded on this date
  // Guard for rows written outside the API; rule 3 already blocks a fifth row via unique slots.
  if (others.length >= 4) {
    return { field: 'slot', message: 'You can add only 4 readings per day.' };
  }

  // 5. Date cannot be in the future
  // Validated in the API because a Postgres CHECK cannot reference CURRENT_DATE.
  if (date > todayString()) {
    return { field: 'date', message: 'Date cannot be in the future.' };
  }

  return null;
}
