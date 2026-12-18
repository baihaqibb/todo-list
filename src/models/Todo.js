const Todo = ({
  name,
  desc = '',
  dueDate = null,
  priority = 0,
  completed = false,
  projectId = null,
}) => {
  return {
    id: crypto.randomUUID(),
    name,
    desc,
    dueDate,
    priority,
    completed,
    projectId,
  };
};

export default Todo;
