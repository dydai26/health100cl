import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={isOpen ? 'nav-open' : ''}>
      <a className="nav-logo" href="#home" onClick={closeMenu}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" className="nav-logo-icon">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M2 12h20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          <path d="M12 7.5c.4-1 1.2-1.5 2-1.5 1.6 0 2.8 1.2 2.8 2.8 0 3-4.8 6.2-4.8 6.2s-4.8-3.2-4.8-6.2c0-1.6 1.2-2.8 2.8-2.8.8 0 1.6.5 2 1.5z" fill="#EF4444" stroke="#EF4444" strokeWidth="0.5" />
          <path d="M19 3.5c.2-.5.6-.7 1-.7.8 0 1.4.6 1.4 1.4 0 1.5-2.4 3.1-2.4 3.1s-2.4-1.6-2.4-3.1c0-.8.6-1.4 1.4-1.4.4 0 .8.2 1 .7z" fill="#F43F5E" stroke="#F43F5E" strokeWidth="0.3" />
        </svg>
        Health Forever
      </a>

      {/* Desktop Links */}
      <ul className="nav-links">
        <li>
          <a href="#why">{t.nav.approach}</a>
        </li>
        <li>
          <a href="#programs">{t.nav.programs}</a>
        </li>
        <li style={{ display: 'flex', alignItems: 'center' }}>
          <div className="lang-switcher">
            <button
              onClick={() => setLanguage('en')}
              className={language === 'en' ? 'active' : ''}
              type="button"
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ru')}
              className={language === 'ru' ? 'active' : ''}
              type="button"
            >
              RU
            </button>
            <button
              onClick={() => setLanguage('zh')}
              className={language === 'zh' ? 'active' : ''}
              type="button"
            >
              ZH
            </button>
          </div>
        </li>
        <li>
          <a href="#contact" className="nav-cta">
            {t.nav.contact}
          </a>
        </li>
      </ul>

      {/* Mobile/Tablet Language Switcher */}
      <div className="lang-switcher header-mobile-switcher">
        <button
          onClick={() => setLanguage('en')}
          className={language === 'en' ? 'active' : ''}
          type="button"
        >
          EN
        </button>
        <button
          onClick={() => setLanguage('ru')}
          className={language === 'ru' ? 'active' : ''}
          type="button"
        >
          RU
        </button>
        <button
          onClick={() => setLanguage('zh')}
          className={language === 'zh' ? 'active' : ''}
          type="button"
        >
          ZH
        </button>
      </div>

      {/* Hamburger Toggle */}
      <button
        className={`nav-hamburger ${isOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
        type="button"
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      {/* Mobile Drawer Overlay */}
      <div className={`nav-mobile-overlay ${isOpen ? 'open' : ''}`}>
        <ul className="nav-mobile-links">
          <li>
            <a href="#why" onClick={closeMenu}>
              {t.nav.approach}
            </a>
          </li>
          <li>
            <a href="#programs" onClick={closeMenu}>
              {t.nav.programs}
            </a>
          </li>
          <li>
            <a href="#contact" className="nav-cta" onClick={closeMenu}>
              {t.nav.contact}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
