import "./Details.css";
import el from "../../utils/createElement.js";
import clockOutline from "../../assets/icons/clock-outline.svg";
import circleEditOutline from "../../assets/icons/circle-edit-outline.svg";
import trashCanOutline from "../../assets/icons/trash-can-outline.svg";

const Details = () => {
  return el(
    "div",
    { classList: ["details", "hidden"] },
    el("div", { classList: ["details__name"], text: "New Task" }),
    el("div", { classList: ["details__badges"] }, Badge("Low"), Badge("Work")),
    el("div", {
      classList: ["details__desc"],
      text: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Commodi sunt incidunt corporis beatae ut a rerum iste dolorem, sit tempora dolorum, dignissimos laborum animi aspernatur! Blanditiis magni odio cum modi.",
    }),
    el(
      "div",
      {
        classList: ["details__date"],
      },
      el("img", { classList: ["details__icon"], src: clockOutline }),
      el("div", { classList: ["details__text"], text: "25 Dec 2026" }),
    ),
    el(
      "div",
      { classList: ["details__button-group"] },
      el(
        "button",
        { classList: ["details__btn"] },
        el("img", {
          classList: ["details__btn__icon"],
          src: circleEditOutline,
        }),
      ),
      el(
        "button",
        { classList: ["details__btn"] },
        el("img", { classList: ["details__btn__icon"], src: trashCanOutline }),
      ),
    ),
  );
};

const Badge = (text) => {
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
  return el("span", { classList, text });
};

export default Details;
