export function formatLocalDate(dateObject: Date): string {
  const year = dateObject.getFullYear();
  const month = String(dateObject.getMonth() + 1).padStart(2, "0");
  const day = String(dateObject.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getLastDates(numberOfDays: number): string[] {
  const result: string[] = [];
  for (let offset = numberOfDays - 1; offset >= 0; offset--) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    result.push(formatLocalDate(d));
  }
  return result;
}

export function formatDDMM(dateString: string): string {
  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;
  const [, month, day] = parts;
  return `${day}.${month}`;
}

export function parseLocalDate(dateString: string): Date {
  const parts = dateString.split("-");
  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  return new Date(year, monthIndex, day);
}
