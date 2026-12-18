let view = { type: 'all' };
let selectedTodoId = null;
const subscribers = new Set();

const notify = () => subscribers.forEach((fn) => fn());

export const getView = () => view;
export const getSelectedTodoId = () => selectedTodoId;

export const setView = (newView) => {
  view = newView;
  selectedTodoId = null;
  notify();
};

export const selectTodo = (id) => {
  selectedTodoId = id;
  notify();
};

export const subscribeView = (fn) => {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
};
