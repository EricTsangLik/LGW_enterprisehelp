'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import WhatsAppButton from './WhatsAppButton';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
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
            <Link href="/" onClick={closeMenu}>
              <Image src="/logo.png" alt="Enterprise Ally 企業幫" width={150} height={50} style={{ objectFit: 'contain' }} />
            </Link>
          </div>
          
          <div className="header-actions">
            <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
              <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
            </button>

            <nav className={`main-nav ${isMenuOpen ? 'open' : ''}`} style={{ display: 'flex', alignItems: 'center' }}>
              <ul>
                <li><Link href="/" onClick={closeMenu}>{t('nav.home')}</Link></li>
                <li><Link href="/Company-registration" onClick={closeMenu}>{t('nav.registration')}</Link></li>
                <li><Link href="/Company-secretary" onClick={closeMenu}>{t('nav.secretary')}</Link></li>
                <li><Link href="/Company-account" onClick={closeMenu}>{t('nav.accounting')}</Link></li>
                <li><Link href="/Company-auditing" onClick={closeMenu}>{t('nav.taxation')}</Link></li>
                <li><Link href="/Early-bird" onClick={closeMenu}>{t('nav.earlyBird')}</Link></li>
                <li><Link href="/blog" onClick={closeMenu}>{t('nav.blog')}</Link></li>
                <li><Link href="/contact" onClick={closeMenu}>{t('nav.contact')}</Link></li>
              </ul>
            </nav>
            <button
              onClick={toggleLanguage}
              className="lang-toggle"
            >
              {i18n.language === 'en' ? '中文' : 'EN'}
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {children}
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
                <li><Link href="/Company-registration">{t('nav.registration')}</Link></li>
                <li><Link href="/Company-secretary">{t('nav.secretary')}</Link></li>
                <li><Link href="/Company-account">{t('nav.accounting')}</Link></li>
                <li><Link href="/Company-auditing">{t('nav.taxation')}</Link></li>
                <li><Link href="/Early-bird">{t('nav.earlyBird')}</Link></li>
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
