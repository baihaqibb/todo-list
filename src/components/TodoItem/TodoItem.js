import './TodoItem.css';
import el from '../../utils/createElement.js';
import checkboxBlank from '../../assets/icons/checkbox-blank-outline.svg';
import checkboxMarked from '../../assets/icons/checkbox-marked-outline.svg';
import clockOutline from '../../assets/icons/clock-outline.svg';
import archiveOutline from '../../assets/icons/archive-outline.svg';
import { getState } from '../../utils/store.js';
import { formatDue } from '../../utils/formatDate.js';

const PRIORITY_CLASS = {
  1: 'todo-item--low',
  2: 'todo-item--med',
  3: 'todo-item--high',
};

const TodoItem = (data, { selected } = {}) => {
  const classList = ['todo-item'];
  if (PRIORITY_CLASS[data.priority])
    classList.push(PRIORITY_CLASS[data.priority]);
  if (selected) classList.push('todo-item--selected');
  if (data.completed) classList.push('todo-item--checked');

  const dueDateClassList = ['todo-item__info-text'];
  const due = formatDue(data.dueDate);
  if (due && due.split('d')[0] < 0 && !data.completed)
    dueDateClassList.push('todo-item__info-text--danger');

  const projectName = data.projectId
    ? (getState().projects.find((p) => p.id === data.projectId)?.name ?? 'N/A')
    : 'N/A';

  return el(
    'li',
    { classList, dataset: { id: data.id } },
    el(
      'div',
      { classList: ['todo-item__main'] },
      el(
        'button',
        {
          classList: ['todo-item__checkbox'],
        },
        el('img', {
          classList: ['todo-item__checkicon'],
          src: data.completed ? checkboxMarked : checkboxBlank,
        })
      ),
      el('label', {
        classList: ['todo-item__name'],
        text: data.name,
      })
    ),
    el(
      'div',
      { classList: ['todo-item__info'] },
      el(
        'div',
        { classList: ['todo-item__info-item'] },
        el('img', {
          classList: ['todo-item__info-icon'],
          src: clockOutline,
        }),
        el('div', {
          classList: dueDateClassList,
          text: due ? due : 'N/A',
        })
      ),
      el(
        'div',
        { classList: ['todo-item__info-item'] },
        el('img', {
          classList: ['todo-item__info-icon'],
          src: archiveOutline,
        }),
        el('div', {
          classList: ['todo-item__info-text'],
          text: projectName,
        })
      )
    )
  );
};

export default TodoItem;
