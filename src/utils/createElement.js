const el = (tag, { classList = [], text, src, alt }, ...children) => {
  const e = document.createElement(tag);
  classList.forEach((c) => {
    e.classList.add(c);
  });
  e.textContent = text;
  e.src = src;
  e.alt = alt ? alt : "";
  children.forEach((c) => {
    e.appendChild(c);
  });
  return e;
};

export default el;
