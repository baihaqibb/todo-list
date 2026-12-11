import "./TodoItem.css";
import el from "../../utils/createElement.js";
import checkboxBlank from "../../assets/icons/checkbox-blank-outline.svg";
import checkboxMarked from "../../assets/icons/checkbox-marked-outline.svg";
import clockOutline from "../../assets/icons/clock-outline.svg";

const TodoItem = (name, { checked, priority } = {}) => {
  const classList = ["todo-item"];
  if (checked) classList.push("todo-item--checked");
  switch (priority) {
    case 1:
      classList.push("todo-item--low");
      break;
    case 2:
      classList.push("todo-item--med");
      break;
    case 3:
      classList.push("todo-item--high");
      break;
  }
  const todoEl = el(
    "li",
    { classList },
    el(
      "div",
      { classList: ["todo-item__main"] },
      el(
        "button",
        {
          classList: ["todo-item__checkbox"],
        },
        el("img", {
          classList: ["todo-item__checkicon"],
          src: checked ? checkboxMarked : checkboxBlank,
        }),
      ),
      el("label", {
        classList: ["todo-item__name"],
        text: name,
      }),
    ),
    el(
      "div",
      { classList: ["todo-item__time"] },
      el("img", {
        classList: ["todo-item__clock"],
        src: clockOutline,
      }),
      el("div", {
        classList: ["todo-item__timedesc"],
        text: "7d",
      }),
    ),
  );

  todoEl.addEventListener("click", (e) => {
    const checkbox = e.target.closest(".todo-item__checkbox");
    if (!checkbox) return;

    const todo = checkbox.closest(".todo-item");
    todo.classList.toggle("todo-item--checked");
    const checkicon = checkbox.querySelector(".todo-item__checkicon");
    checkicon.src = todo.classList.contains("todo-item--checked")
      ? checkboxMarked
      : checkboxBlank;
  });

  return todoEl;
};

export default TodoItem;
