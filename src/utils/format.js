const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// Parses YYYY-MM-DD safely without timezone shifts.
export function parseDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function dateParts(dateStr) {
  const date = parseDate(dateStr);
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: MONTHS[date.getMonth()],
    full: `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`,
    weekday: date.toLocaleDateString('en-US', { weekday: 'long' }),
  };
}

export function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function todayISO(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Whole-day difference between two dates (positive if `to` is later).
export function daysBetween(from, to) {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b - a) / 86400000);
}

// Combines a match date (YYYY-MM-DD) and time ("9:00 AM") into a Date.
export function matchDateTime(match) {
  const date = parseDate(match.date);
  const t = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(match.time || '');
  if (t) {
    let hours = Number(t[1]) % 12;
    if (t[3].toUpperCase() === 'PM') hours += 12;
    date.setHours(hours, Number(t[2]), 0, 0);
  } else {
    date.setHours(9, 0, 0, 0);
  }
  return date;
}

// Upcoming matches that are today or later, sorted by date.
export function getUpcomingMatches(matches, now = new Date()) {
  const today = todayISO(now);
  return matches
    .filter((m) => m.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}

// Tells the homepage whether a match is today and when the next one is.
export function getMatchCenter(matches, now = new Date()) {
  const today = todayISO(now);
  const sorted = [...matches].sort(
    (a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)
  );
  const todayMatch = sorted.find((m) => m.date === today) || null;
  const nextMatch = sorted.find((m) => m.date > today) || null;
  const daysUntil = nextMatch ? daysBetween(now, parseDate(nextMatch.date)) : null;
  return { todayMatch, nextMatch, daysUntil };
}
