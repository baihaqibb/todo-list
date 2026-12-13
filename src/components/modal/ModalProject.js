import "./Modal.css";
import el from "../../utils/createElement.js";
import { getState, addProject, updateProject } from "../../utils/store.js";

let fields, header, submitBtn, form, dialog;
let editId = null;

const build = () => {
  fields = {
    name: el("input", {
      classList: ["modal__input"],
      attr: {
        type: "text",
        name: "name",
        required: "",
        maxLength: "100",
        pattern: ".*\\S.*",
        title: "Enter the task name",
        placeholder: "New Task",
      },
    }),
  };

  header = el("h2", { classList: ["modal__header"] });

  submitBtn = el("button", {
    classList: ["modal__btn", "modal__btn--primary"],
    attr: { type: "submit" },
  });
  const cancelBtn = el("button", {
    classList: ["modal__btn"],
    text: "Cancel",
    attr: { type: "button" },
  });

  form = el(
    "form",
    { classList: ["modal__form"] },
    header,
    Field("Project name", fields.name),
    el("div", { classList: ["modal__btn-group"] }, cancelBtn, submitBtn),
  );

  dialog = el("dialog", { classList: ["modal"] }, form);
  cancelBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = fields.name.value.trim() || "New Project";
    if (editId) updateProject(editId, name);
    else addProject(name);
    dialog.close();
  });

  document.body.appendChild(dialog);
};

const Field = (label, control) => {
  return el(
    "div",
    { classList: ["modal__field"] },
    el("label", { classList: ["modal__label"], text: label }),
    control,
  );
};

const ModalProject = ({ project = null } = {}) => {
  if (!dialog) build();
  editId = project?.id ?? null;

  header.textContent = editId ? "Edit project" : "Add new project";
  submitBtn.textContent = editId ? "Save" : "Add";

  fields.name.value = project?.name ?? "";

  dialog.showModal();
  fields.name.focus();
};

export default ModalProject;
