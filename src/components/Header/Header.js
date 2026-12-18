import './Header.css';
import el from '../../utils/createElement.js';
import notebookCheckOutline from '../../assets/icons/notebook-check-outline.svg';

const Header = () => {
  return el(
    'header',
    { classList: ['header'] },
    el(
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
    )
  );
};

export default Header;
