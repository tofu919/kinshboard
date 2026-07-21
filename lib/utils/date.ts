export function isAnnouncementVisible(
  startDate: string | null,
  endDate: string | null,
  now: Date = new Date(),
): boolean {
  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;

  if (start && now < start) return false;
  if (end) {
    const endOfDay = new Date(end);
    endOfDay.setHours(23, 59, 59, 999);
    if (now > endOfDay) return false;
  }
  return true;
}

export function formatDateForInput(date: string | null): string {
  if (!date) return "";
  return date.slice(0, 10);
}
