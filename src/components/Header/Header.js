import './Header.css';
import el from '../../utils/createElement.js';
import notebookCheckOutline from '../../assets/icons/notebook-check-outline.svg';
import weatherSunny from '../../assets/icons/weather-sunny.svg';
import weatherNight from '../../assets/icons/weather-night.svg';
import {
  getSettings,
  setSettings,
  subscribeSettings,
} from '../../utils/settings.js';

const Header = () => {
  const logo = el(
    'div',
    { classList: ['logo'] },
    el('img', {
      classList: ['logo__icon'],
      src: notebookCheckOutline,
      alt: 'Logo',
    }),
    el('div', {
      classList: ['logo__text', 'logo__text--primary'],
      text: 'Miaw',
    }),
    el('div', { classList: ['logo__text'], text: 'Todo' })
  );

  const themeBtn = el('button', { classList: ['header__btn'] });

  themeBtn.addEventListener('click', () => {
    setSettings('theme', getSettings()['theme'] === 'dark' ? 'light' : 'dark');
  });

  const render = () => {
    themeBtn.replaceChildren(
      el('img', {
        classList: ['header__icon'],
        src: getSettings()['theme'] === 'dark' ? weatherSunny : weatherNight,
      })
    );
  };

  render();
  subscribeSettings(render);

  return el('header', { classList: ['header'] }, logo, themeBtn);
};

export default Header;
