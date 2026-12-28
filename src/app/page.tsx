'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

const Home: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div>
      <section className="hero hero-home">
        <div className="container">
          <h1>{t('home.heroTitle')}</h1>
          <p className="hero-intro" style={{ whiteSpace: 'pre-line' }}>
            {t('home.heroDesc')}
          </p>
          <Link href="/contact" className="btn">
            {t('home.freeConsult')}
          </Link>
        </div>
      </section>

      <section className="earlybird-home-banner">
        <div className="container earlybird-home-banner-inner">
          <div>
            <p className="earlybird-home-kicker">{t('earlyBird.kicker')}</p>
            <h2>{t('earlyBird.homeBannerTitle')}</h2>
            <p>{t('earlyBird.homeBannerDesc')}</p>
          </div>
          <Link href="/Early-bird" className="btn">
            {t('earlyBird.homeBannerCta')}
          </Link>
        </div>
      </section>

      <div className="container home-section">
        <h2 className="section-title">{t('home.proServices')}</h2>
        
        <div className="service-grid">
          <div className="service-card">
            <h3>{t('home.regTitle')}</h3>
            <p>{t('home.regDesc')}</p>
            <Link href="/Company-registration" className="service-link" dangerouslySetInnerHTML={{ __html: t('home.learnMore') }} />
          </div>

          <div className="service-card">
            <h3>{t('home.secTitle')}</h3>
            <p>{t('home.secDesc')}</p>
            <Link href="/Company-secretary" className="service-link" dangerouslySetInnerHTML={{ __html: t('home.learnMore') }} />
          </div>

          <div className="service-card">
            <h3>{t('home.accTitle')}</h3>
            <p>{t('home.accDesc')}</p>
            <Link href="/Company-account" className="service-link" dangerouslySetInnerHTML={{ __html: t('home.learnMore') }} />
          </div>

          <div className="service-card">
            <h3>{t('home.taxTitle')}</h3>
            <p>{t('home.taxDesc')}</p>
            <Link href="/Company-auditing" className="service-link" dangerouslySetInnerHTML={{ __html: t('home.learnMore') }} />
          </div>

          <div className="service-card">
            <h3>{t('home.certTitle')}</h3>
            <p>{t('home.certDesc')}</p>
            <Link href="/contact" className="service-link" dangerouslySetInnerHTML={{ __html: t('home.learnMore') }} />
          </div>
        </div>

        {/* Company Intro Section - Split Layout */}
        <div className="company-intro">
          <div className="company-intro-image">
            {/* Image set via CSS background */}
          </div>
          <div className="company-intro-content">
            <div className="intro-item">
              <div className="intro-icon">▲</div>
              <p className="intro-text">
                {t('home.intro1')}
              </p>
            </div>
            <div className="intro-item">
              <div className="intro-icon">▲</div>
              <p className="intro-text">
                {t('home.intro2')}
              </p>
            </div>
          </div>
        </div>

        <section className="why-us-home">
          <h2 className="section-title">{t('home.whyUs')}</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>{t('home.why1Title')}</h4>
              <p>{t('home.why1Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('home.why2Title')}</h4>
              <p>{t('home.why2Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('home.why3Title')}</h4>
              <p>{t('home.why3Desc')}</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section faq-section" style={{ padding: '4rem 0' }}>
          <h2 className="section-title">{t('home.faqTitle')}</h2>
          <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'left' }}>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('home.faq1Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('home.faq1A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('home.faq2Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('home.faq2A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('home.faq3Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('home.faq3A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('home.faq4Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('home.faq4A')}</p>
              </details>
            </div>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('home.faq5Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('home.faq5A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('home.faq6Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('home.faq6A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('home.faq7Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('home.faq7A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('home.faq8Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('home.faq8A')}</p>
              </details>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
