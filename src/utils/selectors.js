import { isToday, isThisWeek } from "date-fns";

const compareDueDates = (a, b) => {
  if (a.dueDate === b.dueDate) return 0;
  if (!a.dueDate) return 1;
  if (!b.dueDate) return -1;
  return a.dueDate < b.dueDate ? -1 : 1;
};

export const selectTodos = (todos, view) => {
  switch (view.type) {
    case "today":
      return todos
        .filter((t) => isToday(t.dueDate))
        .sort((a, b) => b.priority - a.priority);
    case "thisWeek":
      return todos
        .filter((t) => isThisWeek(t.dueDate))
        .sort((a, b) => compareDueDates(a, b) || b.priority - a.priority);
    case "priority":
      return todos
        .filter((t) => t.priority > 0)
        .sort((a, b) => b.priority - a.priority || compareDueDates(a, b));
    case "project":
      return todos
        .filter((t) => t.projectId === view.projectId)
        .sort((a, b) => compareDueDates(a, b) || b.priority - a.priority);
    case "all":
    default:
      return [...todos].sort(
        (a, b) => compareDueDates(a, b) || b.priority - a.priority,
      );
  }
};

export const selectViewTitle = (view, projects) => {
  switch (view.type) {
    case "today":
      return "Today";
    case "thisWeek":
      return "This Week";
    case "priority":
      return "Priority";
    case "project":
      return projects.find((p) => p.id === view.projectId)?.name ?? "Project";
    case "all":
    default:
      return "All Tasks";
  }
};
