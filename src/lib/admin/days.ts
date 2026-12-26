/** Calendar days as "YYYY-MM-DD", which compare and sort as plain text. */

const DAY_MS = 86_400_000;

export const isDay = (text: string) => /^\d{4}-\d{2}-\d{2}$/.test(text);

export const shiftDay = (day: string, by: number) => new Date(Date.parse(day) + by * DAY_MS).toISOString().slice(0, 10);

/** How many of `days` fall in each run of `size` days from `start`. Days outside every run are left out. */
export function countByRun(days: string[], start: string, size: number, runs: number): number[] {
  const counts = new Array<number>(runs).fill(0);
  for (const day of days) {
    const run = Math.floor((Date.parse(day) - Date.parse(start)) / DAY_MS / size);
    if (run >= 0 && run < runs) counts[run] += 1;
  }
  return counts;
}

/** Whole-number axis marks from 0 to at least `max`, in steps of 1, 2 or 5 times a power of ten. */
export function axisTicks(max: number): number[] {
  let step = 1;
  for (let index = 0; step * 4 < max; index += 1) step = [1, 2, 5][index % 3] * 10 ** Math.floor(index / 3);
  return Array.from({ length: Math.max(1, Math.ceil(max / step)) + 1 }, (_, index) => index * step);
}
