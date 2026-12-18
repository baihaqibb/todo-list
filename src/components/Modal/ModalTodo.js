import './Modal.css';
import el from '../../utils/createElement.js';
import { addTodo, getState, updateTodo } from '../../utils/store.js';

let fields, header, submitBtn, form, dialog;
let editId = null;

const PRIORITY = { low: 1, med: 2, high: 3 };
const PRIORITY_REV = { 0: 'none', 1: 'low', 2: 'med', 3: 'high' };

const build = () => {
  fields = {
    name: el('input', {
      classList: ['modal__input'],
      attr: {
        type: 'text',
        name: 'name',
        required: '',
        maxLength: '100',
        pattern: '.*\\S.*',
        title: 'Enter the task name',
        placeholder: 'New Task',
      },
    }),
    desc: el('textarea', {
      classList: ['modal__textarea'],
      attr: {
        name: 'desc',
        rows: '3',
        placeholder: 'Description goes here...',
      },
    }),
    dueDate: el('input', {
      classList: ['modal__date'],
      attr: {
        type: 'date',
      },
    }),
    priority: RadioButton('priority', [
      ['none', 'None', true],
      ['low', 'Low'],
      ['med', 'Medium'],
      ['high', 'High'],
    ]),
    projectId: Select('project', []),
  };

  header = el('h2', { classList: ['modal__header'] });

  submitBtn = el('button', {
    classList: ['modal__btn', 'modal__btn--primary'],
    attr: { type: 'submit' },
  });
  const cancelBtn = el('button', {
    classList: ['modal__btn'],
    text: 'Cancel',
    attr: { type: 'button' },
  });

  form = el(
    'form',
    { classList: ['modal__form'] },
    header,
    Field('Task name', fields.name),
    Field('Description', fields.desc),
    Field('Due date', fields.dueDate),
    Field('Priority', fields.priority),
    Field('Save to', fields.projectId),
    el('div', { classList: ['modal__btn-group'] }, cancelBtn, submitBtn)
  );

  dialog = el('dialog', { classList: ['modal'] }, form);
  cancelBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      name: fields.name.value.trim() || 'New Task',
      desc: fields.desc.value.trim(),
      dueDate: fields.dueDate.value || null,
      priority: PRIORITY[form.elements.priority.value] || 0,
      projectId: fields.projectId.value || null,
    };
    if (editId) updateTodo(editId, data);
    else addTodo(data);
    dialog.close();
  });

  document.body.appendChild(dialog);
};

const RadioButton = (name, options) => {
  return el(
    'div',
    {
      classList: ['radio-btn-group'],
    },
    ...options.map(([value, label, checked]) => {
      const attr = {
        type: 'radio',
        name,
        value,
      };
      if (checked) attr['checked'] = '';

      return el(
        'div',
        { classList: ['radio-btn'] },
        el('input', {
          classList: ['radio-btn__input'],
          id: value,
          attr,
        }),
        el('label', {
          classList: ['radio-btn__label'],
          text: label,
          id: value,
          attr: { for: value },
        })
      );
    })
  );
};

const Select = (name, options) => {
  return el(
    'select',
    {
      classList: ['modal__select'],
      attr: { name },
    },
    ...options.map(([value, text]) =>
      el('option', { classList: ['modal__option'], text, attr: { value } })
    )
  );
};

const Field = (label, control) => {
  return el(
    'div',
    { classList: ['modal__field'] },
    el('label', { classList: ['modal__label'], text: label }),
    control
  );
};

const ModalTodo = ({ todo = null, projectId = null } = {}) => {
  if (!dialog) build();
  editId = todo?.id ?? null;

  header.textContent = editId ? 'Edit task' : 'Add new task';
  submitBtn.textContent = editId ? 'Save' : 'Add';

  fields.projectId.replaceChildren(
    el('option', {
      classList: ['modal__option'],
      text: 'No project',
      attr: { value: '' },
    }),
    ...getState().projects.map((p) =>
      el('option', {
        classList: ['modal__option'],
        text: p.name,
        attr: { value: p.id },
      })
    )
  );

  fields.name.value = todo?.name ?? '';
  fields.desc.value = todo?.desc ?? '';
  fields.dueDate.value = todo?.dueDate ?? '';
  form.elements.priority.value = PRIORITY_REV[todo?.priority] ?? 'none';
  fields.projectId.value = todo ? (todo.projectId ?? '') : (projectId ?? '');

  dialog.showModal();
  fields.name.focus();
};

export default ModalTodo;
