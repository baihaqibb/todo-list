import Todo from '../models/Todo.js';
import Project from '../models/Project.js';

const KEY = 'todo-list';
const subscribers = new Set();

const load = () => {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data && Array.isArray(data.todos) && Array.isArray(data.projects)) {
      return data;
    }
  } catch (e) {
    console.error('Failed to load data:', e);
  }
  return null;
};

let state = load() ?? { todos: [], projects: [] };

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save data:', e);
  }
  subscribers.forEach((fn) => fn());
};

export const getState = () => state;

export const subscribe = (fn) => {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
};

// -- TODO RELATED FUNCTIONS --

export const addTodo = (data) => {
  const todo = Todo(data);
  state.todos.push(todo);
  save();
  return todo;
};

export const updateTodo = (id, data) => {
  const todo = state.todos.find((t) => t.id === id);
  if (!todo) return;
  Object.assign(todo, data);
  save();
};

export const deleteTodo = (id) => {
  state.todos = state.todos.filter((t) => t.id !== id);
  save();
};

// -- PROJECT RELATED FUNCTIONS --

export const addProject = (name) => {
  const project = Project(name);
  state.projects.push(project);
  save();
  return project;
};

export const updateProject = (id, name) => {
  const project = state.projects.find((p) => p.id === id);
  if (!project) return;
  project.name = name;
  save();
};

export const deleteProject = (id) => {
  state.todos.forEach((t) => {
    if (t.projectId === id) t.projectId = null;
  });
  state.projects = state.projects.filter((p) => p.id !== id);
  save();
};
