const el = (
  tag,
  {
    classList = [],
    id,
    text,
    src,
    alt,
    inputType,
    labelFor,
    dataset = {},
  } = {},
  ...children
) => {
  const e = document.createElement(tag);
  classList.forEach((c) => {
    e.classList.add(c);
  });
  if (id) e.id = id;
  if (text) e.textContent = text;
  if (src) e.src = src;
  if (alt) e.alt = alt;
  if (inputType) e.type = inputType;
  if (labelFor) e.htmlFor = labelFor;
  Object.entries(dataset).forEach(([key, val]) => {
    if (val !== undefined) e.dataset[key] = val;
  });
  children.forEach((c) => {
    e.appendChild(c);
  });
  return e;
};

export default el;
