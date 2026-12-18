import './Footer.css';
import el from '../../utils/createElement.js';

const Footer = () => {
  return el('footer', {
    classList: ['footer'],
    text: 'Copyright \u00A9 2026 The Miaw Company',
  });
};

export default Footer;
