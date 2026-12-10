import "./Sidebar.css";
import el from "../../utils/createElement.js";
import checkboxMultipleMarked from "../../assets/icons/checkbox-multiple-marked.svg";
import calendarToday from "../../assets/icons/calendar-today.svg";
import calendarWeek from "../../assets/icons/calendar-week.svg";
import star from "../../assets/icons/star.svg";
import plus from "../../assets/icons/plus.svg";

const dummyData = ["Work", "Chores", "Exercise"];

const Sidebar = () => {
  const sidebarEl = el(
    "aside",
    { classList: ["sidebar"] },
    el(
      "ul",
      { classList: ["sidebar__section"] },
      SidebarItem("All", checkboxMultipleMarked, true),
      SidebarItem("Today", calendarToday),
      SidebarItem("This Week", calendarWeek),
      SidebarItem("Priority", star),
    ),

    el("hr", { classList: ["sidebar__divider"] }),

    el("h3", { classList: ["sidebar__header"], text: "Your Projects" }),

    el(
      "ul",
      { classList: ["sidebar__section"] },
      ...dummyData.map((d) => SidebarItem(d)),
    ),

    el(
      "button",
      { classList: ["sidebar__button"] },
      el("img", {
        classList: ["sidebar__icon"],
        src: plus,
        alt: "New Project",
      }),
      el("div", { classList: ["sidebar__text"], text: "New Project" }),
    ),
  );

  sidebarEl.addEventListener("click", (e) => {
    const sidebarItem = e.target.closest(".sidebar__item");
    if (!sidebarItem) return;

    const current = document.querySelector(".sidebar__item--current");
    if (current) current.classList.remove("sidebar__item--current");

    sidebarItem.classList.add("sidebar__item--current");
  });

  return sidebarEl;
};

const SidebarItem = (text, icon, isCurrent) => {
  return el(
    "li",
    { classList: ["sidebar__item", isCurrent && "sidebar__item--current"] },
    icon
      ? el("img", {
          classList: ["sidebar__icon"],
          src: icon,
          alt: text,
        })
      : el("img", { classList: [] }),
    el("div", { classList: ["sidebar__text"], text: text }),
  );
};

export default Sidebar;
