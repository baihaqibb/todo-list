import "./Content.css";
import el from "../../utils/createElement.js";
import Todo from "../todo/Todo.js";
import plus from "../../assets/icons/plus.svg";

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
      Todo("New Task"),
      Todo("New Task 2", { checked: true, priority: 1 }),
      Todo("New Task 3", { priority: 2 }),
      Todo("New Task 4", { priority: 3 }),
    ),
  );

  contentEl.addEventListener("click", (e) => {
    if (e.target.closest(".todo__checkbox")) return;
    const todo = e.target.closest(".todo");
    if (!todo) return;

    const selected = document.querySelector(".todo--selected");
    todo.classList.toggle("todo--selected");
    if (selected) selected.classList.remove("todo--selected");
  });

  return contentEl;
};

export default Content;
