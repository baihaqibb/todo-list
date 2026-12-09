import "./Header.css";
import el from "../../utils/createElement.js";
import notebook from "../../assets/icons/notebook.svg";

const Header = () => {
  return el(
    "header",
    { classList: ["header"] },
    el(
      "div",
      { classList: ["logo"] },
      el("img", { classList: ["logo__icon"], src: notebook, alt: "Logo" }),
      el("div", {
        classList: ["logo__text", "primary"],
        text: "Miaw",
      }),
      el("div", { classList: ["logo__text"], text: "Notes" }),
    ),
  );
};

export default Header;
