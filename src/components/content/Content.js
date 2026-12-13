import "./Content.css";
import el from "../../utils/createElement.js";
import plus from "../../assets/icons/plus.svg";
import pencil from "../../assets/icons/pencil.svg";
import trashCan from "../../assets/icons/trash-can.svg";
import {
  deleteProject,
  getState,
  subscribe,
  updateTodo,
} from "../../utils/store.js";
import {
  getView,
  getSelectedTodoId,
  selectTodo,
  subscribeView,
  setView,
} from "../../utils/view.js";
import { selectViewTitle, selectTodos } from "../../utils/selectors.js";
import TodoItem from "../../components/todoItem/TodoItem.js";
import ModalTodo from "../modal/ModalTodo.js";
import ModalProject from "../modal/ModalProject.js";

const Content = () => {
  const title = el("h1", { classList: ["content__title"] });

  const addBtn = el(
    "button",
    { classList: ["content__btn", "content__btn--primary"] },
    el("img", { classList: ["content__icon"], src: plus }),
    el("div", { classList: ["content__text"], text: "Add Task" }),
  );
  addBtn.addEventListener("click", () => {
    ModalTodo({ projectId: getView().projectId });
  });

  const editBtn = el(
    "button",
    { classList: ["content__btn"] },
    el("img", { classList: ["content__icon"], src: pencil }),
  );
  editBtn.addEventListener("click", () => {
    const { projectId } = getView();
    if (!projectId) return;
    const project = getState().projects.find((p) => p.id === projectId);
    if (!project) return;
    ModalProject({ project });
  });

  const deleteBtn = el(
    "button",
    { classList: ["content__btn", "content__btn--danger"] },
    el("img", { classList: ["content__icon"], src: trashCan }),
  );
  deleteBtn.addEventListener("click", () => {
    const { projectId } = getView();
    if (!projectId) return;
    if (!confirm("Are you sure you want to delete this project?")) return;
    setView({ type: "all" });
    deleteProject(projectId);
  });

  const emptyList = el("div", {
    classList: ["content__empty"],
    text: "Looks like you don't have any more tasks to do!",
  });

  const list = el("ul", { classList: ["content__list"] });
  const content = el("main", { classList: ["content"] }, list);

  const render = () => {
    const { todos, projects } = getState();
    const view = getView();
    const selectedTodoId = getSelectedTodoId();
    const buttons = [addBtn];
    const children = [];

    if (view.projectId) {
      (buttons.push(editBtn), buttons.push(deleteBtn));
    }

    const header = el(
      "div",
      { classList: ["content__header"] },
      title,
      el("div", { classList: ["content__button-group"] }, ...buttons),
    );
    title.textContent = selectViewTitle(view, projects);
    children.push(header);

    const visible = selectTodos(todos, view);
    if (visible.length === 0) children.push(emptyList);
    children.push(
      ...visible.map((t) => TodoItem(t, { selected: t.id === selectedTodoId })),
    );
    list.replaceChildren(...children);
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
