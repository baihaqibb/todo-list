import "./Sidebar.css";
import el from "../../utils/createElement.js";
import checkboxMultipleMarked from "../../assets/icons/checkbox-multiple-marked.svg";
import calendarToday from "../../assets/icons/calendar-today.svg";
import calendarWeek from "../../assets/icons/calendar-week.svg";
import star from "../../assets/icons/star.svg";
import plus from "../../assets/icons/plus.svg";
import { getState, subscribe, addProject } from "../../utils/store.js";
import { getView, setView, subscribeView } from "../../utils/view.js";
import { add } from "date-fns";

const MAIN_TABS = [
  { type: "all", label: "All", icon: checkboxMultipleMarked },
  { type: "today", label: "Today", icon: calendarToday },
  { type: "thisWeek", label: "This Week", icon: calendarWeek },
  { type: "priority", label: "Priority", icon: star },
];

const Sidebar = () => {
  const mainTabList = el("ul", { classList: ["sidebar__section"] });
  const projectTabList = el("ul", { classList: ["sidebar__section"] });
  const newProjectBtn = el(
    "button",
    { classList: ["sidebar__button"] },
    el("img", { classList: ["sidebar__icon"], src: plus }),
    el("div", { classList: ["sidebar__text"], text: "New Project" }),
  );

  const sidebar = el(
    "aside",
    { classList: ["sidebar"] },
    mainTabList,
    el("hr", { classList: ["sidebar__divider"] }),
    el("h3", { classList: ["sidebar__header"], text: "Your Projects" }),
    projectTabList,
    newProjectBtn,
  );

  const render = () => {
    const view = getView();
    mainTabList.replaceChildren(
      ...MAIN_TABS.map((t) =>
        SidebarItem(t.label, t.icon, { type: t.type }, view),
      ),
    );
    projectTabList.replaceChildren(
      ...getState().projects.map((p) =>
        SidebarItem(p.name, null, { type: "project", projectId: p.id }, view),
      ),
    );
  };

  sidebar.addEventListener("click", (e) => {
    const item = e.target.closest(".sidebar__item");
    if (!item) return;
    const { viewType, projectId } = item.dataset;
    setView(
      viewType === "project"
        ? { type: viewType, projectId: projectId }
        : { type: viewType },
    );
  });

  newProjectBtn.addEventListener("click", (e) => {
    const name = prompt("New project name:")?.trim();
    if (name) addProject(name);
  });

  render();
  subscribe(render);
  subscribeView(render);

  return sidebar;
};

const SidebarItem = (text, icon, target, currentView) => {
  const classList = ["sidebar__item"];
  const children = [el("div", { classList: ["sidebar__text"], text })];

  const isCurrent =
    currentView.type === target.type &&
    currentView.projectId === target.projectId;

  if (isCurrent) classList.push("sidebar__item--current");
  if (icon)
    children.unshift(
      el("img", {
        classList: ["sidebar__icon"],
        src: icon,
      }),
    );

  return el(
    "li",
    {
      classList,
      dataset: { viewType: target.type, projectId: target.projectId },
    },
    ...children,
  );
};

export default Sidebar;
