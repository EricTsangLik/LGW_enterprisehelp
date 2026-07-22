import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageLayout from '../components/PageLayout';

const Registration: React.FC = () => {
  const { t } = useTranslation();

  return (
    <PageLayout
      seoTitle={t('registration.title')}
      description={t('registration.desc')}
      canonicalUrl="/Company-registration"
    >
      <div>
      {/* Hero Section */}
      <section className="hero hero-registration">
        <div className="container">
          <h1>{t('registration.title')}</h1>
          <p>{t('registration.desc')}</p>
          <Link to="/contact" className="btn btn-secondary">{t('registration.startNow')}</Link>
        </div>
      </section>

      {/* Service Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('registration.supportTitle')}</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>{t('registration.svc1Title')}</h3>
              <p>{t('registration.svc1Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('registration.svc2Title')}</h3>
              <p>{t('registration.svc2Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('registration.svc3Title')}</h3>
              <p>{t('registration.svc3Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('registration.svc4Title')}</h3>
              <p>{t('registration.svc4Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('registration.svc5Title')}</h3>
              <p>{t('registration.svc5Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">{t('registration.processTitle')}</h2>
          <div className="process-flow">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>{t('registration.proc1Title')}</h3>
              <p>{t('registration.proc1Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>{t('registration.proc2Title')}</h3>
              <p>{t('registration.proc2Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>{t('registration.proc3Title')}</h3>
              <p>{t('registration.proc3Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>{t('registration.proc4Title')}</h3>
              <p>{t('registration.proc4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Tables */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('registration.pricingTitle')}</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>{t('registration.plan1Title')}</h3>
              <div className="price">{t('registration.plan1Price')}<span>{t('registration.plan1Sub')}</span></div>
              <p>{t('registration.plan1Target')}</p>
              <ul className="features-list">
                <li>{t('registration.plan1Feat1')}</li>
                <li>{t('registration.plan1Feat2')}</li>
                <li>{t('registration.plan1Feat3')}</li>
                <li>{t('registration.plan1Feat4')}</li>
                <li>{t('registration.plan1Feat5')}</li>
                <li>{t('registration.plan1Feat6')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('registration.startNow')}</Link>
            </div>
            <div className="pricing-card featured">
              <h3>{t('registration.plan2Title')}</h3>
              <div className="price">{t('registration.plan2Price')}<span>{t('registration.plan2Sub')}</span></div>
              <p>{t('registration.plan2Target')}</p>
              <ul className="features-list">
                <li>{t('registration.plan2Feat1')}</li>
                <li>{t('registration.plan2Feat2')}</li>
                <li>{t('registration.plan2Feat3')}</li>
                <li>{t('registration.plan2Feat4')}</li>
                <li>{t('registration.plan2Feat5')}</li>
                <li>{t('registration.plan2Feat6')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('registration.startNow')}</Link>
            </div>
            <div className="pricing-card">
              <h3>{t('registration.plan3Title')}</h3>
              <div className="price">{t('registration.plan3Price')}<span>{t('registration.plan3Sub')}</span></div>
              <p>{t('registration.plan3Target')}</p>
              <ul className="features-list">
                <li>{t('registration.plan3Feat1')}</li>
                <li>{t('registration.plan3Feat2')}</li>
                <li>{t('registration.plan3Feat3')}</li>
                <li>{t('registration.plan3Feat4')}</li>
                <li>{t('registration.plan3Feat5')}</li>
                <li>{t('registration.plan3Feat6')}</li>
                <li>{t('registration.plan3Feat7')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('registration.startNow')}</Link>
            </div>
          </div>
          <p style={{ textAlign: 'center', marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>{t('registration.disclaimer')}</p>
        </div>
      </section>

      {/* Package Comparison Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('registration.compTitle')}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                  <th style={{ padding: '15px', textAlign: 'left', minWidth: '150px' }}>{t('registration.compH1')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>{t('registration.compH2')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px', backgroundColor: '#C6A969' }}>{t('registration.compH3')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>{t('registration.compH4')}</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('registration.compReg')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('registration.compGov')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('registration.compCert')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('registration.compSec')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('registration.compBox')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('registration.compBox1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('registration.compRegChange')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('registration.compBox1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('registration.compAddr')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('registration.compAddr1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('registration.compAddr1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('registration.compMail')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('registration.compMail1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('registration.compMail1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">{t('registration.whyTitle')}</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>{t('registration.why1Title')}</h4>
              <p>{t('registration.why1Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('registration.why2Title')}</h4>
              <p>{t('registration.why2Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('registration.why3Title')}</h4>
              <p>{t('registration.why3Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('registration.why4Title')}</h4>
              <p>{t('registration.why4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('registration.faqTitle')}</h2>
          <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'left' }}>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('registration.faq1Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('registration.faq1A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('registration.faq2Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('registration.faq2A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('registration.faq3Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('registration.faq3A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('registration.faq4Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('registration.faq4A')}</p>
              </details>
            </div>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('registration.faq5Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('registration.faq5A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('registration.faq6Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('registration.faq6A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('registration.faq7Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('registration.faq7A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('registration.faq8Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('registration.faq8A')}</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>{t('registration.ctaTitle')}</h2>
          <p>{t('registration.ctaDesc')}</p>
          <Link to="/contact" className="btn cta-btn">{t('registration.ctaBtn')}</Link>
        </div>
      </section>
    </div>
    </PageLayout>
  );
};

export default Registration;
