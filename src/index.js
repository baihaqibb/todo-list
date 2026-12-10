import "./style.css";
import Header from "./components/header/Header.js";
import Sidebar from "./components/sidebar/Sidebar.js";
import Content from "./components/content/Content.js";
import Details from "./components/details/Details.js";
import Footer from "./components/footer/Footer.js";

document.body.replaceChildren(
  Header(),
  Sidebar(),
  Content(),
  Details(),
  Footer(),
);
