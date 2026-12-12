const el = (
  tag,
  { classList = [], id, text, src, alt, dataset = {}, attr = {} } = {},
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
  Object.entries(dataset).forEach(([key, val]) => {
    if (val !== undefined) e.dataset[key] = val;
  });
  Object.entries(attr).forEach(([key, val]) => e.setAttribute(key, val));
  children.forEach((c) => {
    e.appendChild(c);
  });
  return e;
};

export default el;
