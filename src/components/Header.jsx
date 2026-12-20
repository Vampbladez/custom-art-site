import { SITE } from '../data.js';

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" className="brand">{SITE.name}</a>
        <nav className="nav" aria-label="Основная навигация">
          <a href="#works">Работы</a>
          <a href="#more">Ещё</a>
          <a href="#contact" className="nav__cta">Заказать</a>
        </nav>
      </div>
    </header>
  );
}
