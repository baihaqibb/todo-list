import "./Content.css";
import el from "../../utils/createElement.js";
import plus from "../../assets/icons/plus.svg";
import { getState, subscribe, updateTodo } from "../../utils/store.js";
import {
  getView,
  getSelectedTodoId,
  selectTodo,
  subscribeView,
} from "../../utils/view.js";
import { selectViewTitle, selectTodos } from "../../utils/selectors.js";
import TodoItem from "../../components/todoItem/TodoItem.js";

const Content = () => {
  const title = el("h1", { classList: ["content__title"] });
  const header = el(
    "div",
    { classList: ["content__header"] },
    title,
    el(
      "button",
      { classList: ["content__button"] },
      el("img", { classList: ["content__icon"], src: plus }),
      el("div", { classList: ["content__text"], text: "Add Text" }),
    ),
  );
  const list = el("ul", { classList: ["content__list"] });
  const content = el("main", { classList: ["content"] }, list);

  const render = () => {
    const { todos, projects } = getState();
    const view = getView();
    const selectedTodoId = getSelectedTodoId();

    title.textContent = selectViewTitle(view, projects);
    const visible = selectTodos(todos, view);
    list.replaceChildren(
      header,
      ...visible.map((t) => TodoItem(t, { selected: t.id === selectedTodoId })),
    );
  };

  content.addEventListener("click", (e) => {
    const todoItem = e.target.closest(".todo-item");
    if (!todoItem) return;
    const id = todoItem.dataset.id;

    if (e.target.closest(".todo-item__checkbox")) {
      const todo = getState().todos.find((t) => t.id === id);
      console.log(todo);
      updateTodo(id, { completed: !todo.completed });
      return;
    }
    selectTodo(getSelectedTodoId() === id ? null : id);
  });

  render();
  subscribe(render);
  subscribeView(render);

  return content;
};

export default Content;
