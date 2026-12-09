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
      el("img", { classList: ["logo--icon"], src: notebook, alt: "Logo" }),
      el("div", {
        classList: ["logo--text", "primary"],
        text: "Miaw",
      }),
      el("div", { classList: ["logo--text"], text: "Notes" }),
    ),
  );
};

export default Header;
