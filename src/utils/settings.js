const subscribers = new Set();
const notify = () => subscribers.forEach((fn) => fn());

const settings = {
  theme: localStorage.getItem('theme'),
};

export const getSettings = () => {
  if (!localStorage.getItem('theme'))
    setSettings(
      'theme',
      matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    );
  return settings;
};

export const setSettings = (key, val) => {
  settings[key] = val;
  localStorage.setItem(key, val);
  if (key === 'theme') document.documentElement.dataset.theme = val;
  notify();
};

export const subscribeSettings = (fn) => {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
};
