const Project = (name) => {
  return { id: crypto.randomUUID(), name };
};

export default Project;
