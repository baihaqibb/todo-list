import "./style.css";
import el from "./utils/createElement.js";
import Header from "./components/header/Header.js";
import Sidebar from "./components/sidebar/Sidebar.js";
import Footer from "./components/footer/Footer.js";

document.body.replaceChildren(
  Header(),
  Sidebar(),
  el("div", { text: "world" }),
  Footer(),
);
