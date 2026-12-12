import "./style.css";
import el from "./utils/createElement.js";
import Header from "./components/header/Header.js";
import Sidebar from "./components/sidebar/Sidebar.js";
import Content from "./components/content/Content.js";
import Details from "./components/details/Details.js";
import Footer from "./components/footer/Footer.js";

import { getState, addProject, addTodo } from "./utils/store.js";

if (getState().todos.length === 0 && getState().projects.length === 0) {
  const work = addProject("Work");
  addProject("Chores");
  addTodo({
    name: "Code review",
    desc: "asdf",
    dueDate: "2026-12-25",
    priority: 3,
    projectId: work.id,
  });
  addTodo({
    name: "Do something",
    desc: "asfdjlk",
    dueDate: "2026-12-12",
    priority: 0,
  });
  addTodo({ name: "Just check this off" });
}

document.body.replaceChildren(
  Header(),
  el("div", { classList: ["app-container"] }, Sidebar(), Content(), Details()),
  Footer(),
);
