import "./Todo.css";
import el from "../../utils/createElement.js";
import checkboxBlank from "../../assets/icons/checkbox-blank-outline.svg";
import checkboxMarked from "../../assets/icons/checkbox-marked-outline.svg";
import clockOutline from "../../assets/icons/clock-outline.svg";

const Todo = (name, checked) => {
  const todoEl = el(
    "li",
    { classList: ["todo", checked && "todo--checked"] },
    el(
      "div",
      { classList: ["todo__main"] },
      el(
        "button",
        {
          classList: ["todo__checkbox"],
        },
        el("img", {
          classList: ["todo__checkicon"],
          src: checked ? checkboxMarked : checkboxBlank,
        }),
      ),
      el("label", {
        classList: ["todo__name"],
        text: name,
      }),
    ),
    el(
      "div",
      { classList: ["todo__time"] },
      el("img", {
        classList: ["todo__clock"],
        src: clockOutline,
      }),
      el("div", {
        classList: ["todo__timedesc"],
        text: "7d",
      }),
    ),
  );

  todoEl.addEventListener("click", (e) => {
    const checkbox = e.target.closest(".todo__checkbox");
    if (!checkbox) return;

    const todo = checkbox.closest(".todo");
    todo.classList.toggle("todo--checked");
    const checkicon = checkbox.querySelector(".todo__checkicon");
    checkicon.src = todo.classList.contains("todo--checked")
      ? checkboxMarked
      : checkboxBlank;
  });

  return todoEl;
};

export default Todo;
