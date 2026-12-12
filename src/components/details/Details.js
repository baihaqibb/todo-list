import "./Details.css";
import el from "../../utils/createElement.js";
import clockOutline from "../../assets/icons/clock-outline.svg";
import archiveOutline from "../../assets/icons/archive-outline.svg";
import check from "../../assets/icons/check.svg";
import calendar from "../../assets/icons/calendar.svg";
import circleEditOutline from "../../assets/icons/circle-edit-outline.svg";
import trashCanOutline from "../../assets/icons/trash-can-outline.svg";
import { deleteTodo, getState, subscribe } from "../../utils/store.js";
import { getView } from "../../utils/view.js";
import {
  getSelectedTodoId,
  selectTodo,
  subscribeView,
} from "../../utils/view.js";
import { parseISO } from "date-fns";
import { formatDue } from "../../utils/formatter.js";
import ModalTodo from "../modal/ModalTodo.js";

const PRIORITY = { 1: "Low", 2: "Medium", 3: "High" };

const Details = () => {
  const details = el("div", { classList: ["details", "hidden"] });

  const render = () => {
    const { todos, projects } = getState();
    const todo = todos.find((t) => t.id === getSelectedTodoId());

    details.classList.toggle("hidden", !todo);
    if (!todo) return;

    const project = projects.find((p) => p.id === todo.projectId);
    const badges = [];
    if (todo.priority > 0) badges.push(Badge(PRIORITY[todo.priority]));
    if (todo.dueDate) badges.push(Badge(formatDue(todo.dueDate), clockOutline));
    if (project) badges.push(Badge(project.name, archiveOutline));
    if (todo.completed) badges.push(Badge("Done!", check));

    const editBtn = el(
      "button",
      {
        classList: ["details__btn"],
      },
      el("img", { classList: ["details__btn__icon"], src: circleEditOutline }),
    );
    editBtn.addEventListener("click", () => {
      ModalTodo({ todo, projectId: getView().projectId });
    });
    const deleteBtn = el(
      "button",
      {
        classList: ["details__btn"],
      },
      el("img", { classList: ["details__btn__icon"], src: trashCanOutline }),
    );
    deleteBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to delete this task?")) {
        selectTodo(null);
        deleteTodo(todo.id);
      }
    });

    const descClassList = ["details__desc"];
    let desc;
    if (todo.desc?.trim()) {
      desc = todo.desc;
    } else {
      desc = "No description provided.";
      descClassList.push("details__desc--no-desc");
    }

    const dateText = todo.dueDate
      ? parseISO(todo.dueDate).toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "No due date";

    details.replaceChildren(
      el("div", { classList: ["details__name"], text: todo.name }),
      el("div", { classList: ["details__badges"] }, ...badges),
      el("div", { classList: descClassList, text: desc }),
      el(
        "div",
        { classList: ["details__date"] },
        el("img", { classList: ["details__icon"], src: calendar }),
        el("div", { classList: ["details__text"], text: dateText }),
      ),
      el("div", { classList: ["details__button-group"] }, editBtn, deleteBtn),
    );
  };

  render();
  subscribe(render);
  subscribeView(render);

  return details;
};

const Badge = (text, icon) => {
  const classList = ["badge"];

  switch (text) {
    case "Low":
      classList.push("badge--low");
      break;
    case "Medium":
      classList.push("badge--med");
      break;
    case "High":
      classList.push("badge--high");
      break;
  }

  const children = [el("span", { classList: ["badge__text"], text })];

  if (icon)
    children.unshift(el("img", { classList: ["badge__icon"], src: icon }));

  return el("span", { classList }, ...children);
};

export default Details;
