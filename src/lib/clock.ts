/** "07:30" on the wall becomes "7:30 am" on the page. */
export function clock(time: string): string {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
}
export const span = (open: string, close: string) => `${clock(open)} to ${clock(close)}`;
