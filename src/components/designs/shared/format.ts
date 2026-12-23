const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function parts(date: string): { year: string; month: string; day: number } {
  const [year, month, day] = date.split('-');
  return { year, month: MONTHS[Number(month) - 1], day: Number(day) };
}

/** 19 December 2026 */
export function longDate(date: string): string {
  const { year, month, day } = parts(date);
  return `${day} ${month} ${year}`;
}

/** 19 Dec 2026 */
export function shortDate(date: string): string {
  const { year, month, day } = parts(date);
  return `${day} ${month.slice(0, 3)} ${year}`;
}

/** 19 Dec */
export function dayMonth(date: string): string {
  const { month, day } = parts(date);
  return `${day} ${month.slice(0, 3)}`;
}

export function monthYear(date: string): string {
  const { year, month } = parts(date);
  return `${month} ${year}`;
}

export function yearOf(date: string): string {
  return date.slice(0, 4);
}

export function eventDates(dates: string[]): string {
  if (dates.length === 1) return shortDate(dates[0]);
  return `${dates.slice(0, -1).map(dayMonth).join(', ')} & ${shortDate(dates[dates.length - 1])}`;
}

export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(' ');
}
