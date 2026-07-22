import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import WhatsAppButton from './WhatsAppButton';

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'zh' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="logo">
            <Link to="/" onClick={closeMenu}>
              <img src="/logo.png" alt="Enterprise Ally 企業幫" style={{ height: '50px', display: 'block' }} />
            </Link>
          </div>
          
          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
            <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
          </button>

          <nav className={`main-nav ${isMenuOpen ? 'open' : ''}`} style={{ display: 'flex', alignItems: 'center' }}>
            <ul>
              <li><Link to="/" onClick={closeMenu}>{t('nav.home')}</Link></li>
              <li><Link to="/Company-registration" onClick={closeMenu}>{t('nav.registration')}</Link></li>
              <li><Link to="/Company-secretary" onClick={closeMenu}>{t('nav.secretary')}</Link></li>
              <li><Link to="/Company-account" onClick={closeMenu}>{t('nav.accounting')}</Link></li>
              <li><Link to="/Company-auditing" onClick={closeMenu}>{t('nav.taxation')}</Link></li>
              <li><Link to="/blog" onClick={closeMenu}>{t('nav.blog')}</Link></li>
              <li><Link to="/contact" onClick={closeMenu}>{t('nav.contact')}</Link></li>
            </ul>
            <button 
              onClick={toggleLanguage} 
              style={{
                background: 'none', 
                border: '1px solid var(--primary-color)', 
                color: 'var(--primary-color)', 
                padding: '4px 8px', 
                borderRadius: '4px', 
                cursor: 'pointer', 
                marginLeft: '20px',
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}
            >
              {i18n.language === 'en' ? '中文' : 'EN'}
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <WhatsAppButton />

      <footer className="site-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Enterprise Ally 企業幫</h4>
              <p>{t('layout.footerDesc')}</p>
            </div>
            <div className="footer-section">
              <h4>{t('layout.quickLinks')}</h4>
              <ul>
                <li><Link to="/Company-registration">{t('nav.registration')}</Link></li>
                <li><Link to="/Company-secretary">{t('nav.secretary')}</Link></li>
                <li><Link to="/Company-account">{t('nav.accounting')}</Link></li>
                <li><Link to="/Company-auditing">{t('nav.taxation')}</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>{t('layout.contactUs')}</h4>
              <p>{t('layout.email')}</p>
              <p>{t('layout.phone')}</p>
              <p>{t('layout.address')}</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} {t('layout.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
