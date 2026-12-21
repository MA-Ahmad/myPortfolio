// The few date helpers the home page needs. They read `yyyy-MM-dd` as plain calendar days in UTC,
// so the server and every visitor's browser agree, and the page ships without date-fns.

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const DAY_MS = 86_400_000;

const toTime = (date: string) => Date.parse(`${date}T00:00:00Z`);

/** `2026-12-03` as `3 Dec 2026`. */
export function formatDay(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/** 0 is Sunday. */
export const weekdayOf = (date: string) => new Date(toTime(date)).getUTCDay();

/** Every day from `start` to `end`, both included. */
export function eachDay(start: string, end: string) {
  const days: string[] = [];
  for (let time = toTime(start); time <= toTime(end); time += DAY_MS) {
    days.push(new Date(time).toISOString().slice(0, 10));
  }
  return days;
}
