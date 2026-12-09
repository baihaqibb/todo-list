import "./style.css";
import el from "./utils/createElement.js";
import Header from "./components/header/Header.js";
import Footer from "./components/footer/Footer.js";

document.body.replaceChildren(Header(), el("div", { text: "hello" }), Footer());
