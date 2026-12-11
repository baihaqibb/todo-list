import "./Content.css";
import el from "../../utils/createElement.js";
import TodoItem from "../todoItem/TodoItem.js";
import plus from "../../assets/icons/plus.svg";

//TEMP
import Todo from "../../models/Todo.js";

const Content = () => {
  const contentEl = el(
    "main",
    { classList: ["content"] },
    el(
      "ul",
      { classList: ["content__list"] },
      el(
        "div",
        { classList: ["content__header"] },
        el("h1", {
          classList: ["content__title"],
          text: "All tasks",
        }),
        el(
          "button",
          { classList: ["content__button"] },
          el("img", { classList: ["content__icon"], src: plus }),
          el("div", { classList: ["content__text"], text: "Add Task" }),
        ),
      ),
      TodoItem(
        Todo({
          name: "Hello World",
          desc: "adsf",
          dueDate: "2026-12-25",
          priority: 1,
          completed: true,
          projectId: "488e294f-7da4-4d9f-ab98-c6377c323d24",
        }),
      ),
      TodoItem(
        Todo({
          name: "Halo Deck",
          desc: "adsf",
          dueDate: "2026-12-11",
          priority: 0,
          completed: true,
        }),
      ),
      TodoItem(
        Todo({
          name: "Hola",
          desc: "adsf",
          dueDate: "2026-12-01",
          priority: 3,
          completed: true,
        }),
      ),
      TodoItem(
        Todo({
          name: "Hi",
          desc: "adsf",
          dueDate: "2026-12-31",
          priority: 2,
          completed: true,
        }),
      ),
    ),
  );

  contentEl.addEventListener("click", (e) => {
    if (e.target.closest(".todo-item__checkbox")) return;
    const todo = e.target.closest(".todo-item");
    if (!todo) return;

    const selected = document.querySelector(".todo-item--selected");
    todo.classList.toggle("todo-item--selected");
    if (selected) selected.classList.remove("todo-item--selected");
  });

  return contentEl;
};

export default Content;
