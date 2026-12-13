import { differenceInCalendarDays, parseISO, startOfToday } from "date-fns";

export const daysUntil = (s) => {
  return differenceInCalendarDays(parseISO(s), startOfToday());
};

export const formatDue = (s) => {
  if (!s) return "";
  const n = daysUntil(s);
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  return `${n}d`;
};
