import "./Header.css";
import el from "../../utils/createElement.js";
import notebookCheck from "../../assets/icons/notebook-check.svg";

const Header = () => {
  return el(
    "header",
    { classList: ["header"] },
    el(
      "div",
      { classList: ["logo"] },
      el("img", { classList: ["logo__icon"], src: notebookCheck, alt: "Logo" }),
      el("div", {
        classList: ["logo__text", "primary"],
        text: "Miaw",
      }),
      el("div", { classList: ["logo__text"], text: "Todo" }),
    ),
  );
};

export default Header;
