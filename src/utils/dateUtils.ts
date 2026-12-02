export function getToday(): string {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function isTaskOverdue(
  dueDate: string | null,
  isDone: boolean
): boolean {
  if (!dueDate || isDone) {
    return false;
  }

  return dueDate < getToday();
}