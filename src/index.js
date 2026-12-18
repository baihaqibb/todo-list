import './style.css';
import el from './utils/createElement.js';
import Header from './components/Header/Header.js';
import Sidebar from './components/Sidebar/Sidebar.js';
import Content from './components/Content/Content.js';
import Details from './components/Details/Details.js';
import Footer from './components/Footer/Footer.js';

document.documentElement.setAttribute('data-theme', 'dark');
document.body.replaceChildren(
  Header(),
  el('div', { classList: ['app-container'] }, Sidebar(), Content(), Details()),
  Footer()
);
