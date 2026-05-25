import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Taxation: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero Section */}
      <section className="hero hero-taxation">
        <div className="container">
          <h1>{t('taxation.title')}</h1>
          <p>{t('taxation.desc')}</p>
          <Link to="/contact" className="btn btn-secondary">{t('taxation.startNow')}</Link>
        </div>
      </section>

      {/* Service Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('taxation.servicesTitle')}</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>{t('taxation.svc1Title')}</h3>
              <p>{t('taxation.svc1Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('taxation.svc2Title')}</h3>
              <p>{t('taxation.svc2Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('taxation.svc3Title')}</h3>
              <p>{t('taxation.svc3Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('taxation.svc4Title')}</h3>
              <p>{t('taxation.svc4Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('taxation.svc5Title')}</h3>
              <p>{t('taxation.svc5Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('taxation.svc6Title')}</h3>
              <p>{t('taxation.svc6Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">{t('taxation.processTitle')}</h2>
          <div className="process-flow">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>{t('taxation.proc1Title')}</h3>
              <p>{t('taxation.proc1Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>{t('taxation.proc2Title')}</h3>
              <p>{t('taxation.proc2Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>{t('taxation.proc3Title')}</h3>
              <p>{t('taxation.proc3Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>{t('taxation.proc4Title')}</h3>
              <p>{t('taxation.proc4Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>{t('taxation.proc5Title')}</h3>
              <p>{t('taxation.proc5Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Tables */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('taxation.pricingTitle')}</h2>
          <p style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem auto' }}>
            {t('taxation.pricingDesc')}
          </p>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>{t('taxation.plan1Title')}</h3>
              <div className="price">{t('taxation.plan1Price')}<span>{t('taxation.plan1Sub')}</span></div>
              <p>{t('taxation.plan1Target')}</p>
              <ul className="features-list">
                <li>{t('taxation.plan1Feat1')}</li>
                <li>{t('taxation.plan1Feat2')}</li>
                <li>{t('taxation.plan1Feat3')}</li>
                <li>{t('taxation.plan1Feat4')}</li>
                <li>{t('taxation.plan1Feat5')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('taxation.btnSelect')}</Link>
            </div>
            <div className="pricing-card">
              <h3>{t('taxation.plan2Title')}</h3>
              <div className="price">{t('taxation.plan2Price')}<span>{t('taxation.plan2Sub')}</span></div>
              <p>{t('taxation.plan2Target')}</p>
              <ul className="features-list">
                <li>{t('taxation.plan2Feat1')}</li>
                <li>{t('taxation.plan2Feat2')}</li>
                <li>{t('taxation.plan2Feat3')}</li>
                <li>{t('taxation.plan2Feat4')}</li>
                <li>{t('taxation.plan2Feat5')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('taxation.btnSelect')}</Link>
            </div>
            <div className="pricing-card featured">
              <h3>{t('taxation.plan3Title')}</h3>
              <div className="price">{t('taxation.plan3Price')}<span>{t('taxation.plan3Sub')}</span></div>
              <p>{t('taxation.plan3Target')}</p>
              <ul className="features-list">
                <li>{t('taxation.plan3Feat1')}</li>
                <li>{t('taxation.plan3Feat2')}</li>
                <li>{t('taxation.plan3Feat3')}</li>
                <li>{t('taxation.plan3Feat4')}</li>
                <li>{t('taxation.plan3Feat5')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('taxation.btnSelect')}</Link>
            </div>
            <div className="pricing-card">
              <h3>{t('taxation.plan4Title')}</h3>
              <div className="price">{t('taxation.plan4Price')}<span>{t('taxation.plan4Sub')}</span></div>
              <p>{t('taxation.plan4Target')}</p>
              <ul className="features-list">
                <li>{t('taxation.plan4Feat1')}</li>
                <li>{t('taxation.plan4Feat2')}</li>
                <li>{t('taxation.plan4Feat3')}</li>
                <li>{t('taxation.plan4Feat4')}</li>
                <li>{t('taxation.plan4Feat5')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('taxation.btnSelect')}</Link>
            </div>
          </div>
          
          <div style={{ marginTop: '3rem', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #eee' }}>
                  <th style={{ padding: '15px', textAlign: 'left' }}>{t('taxation.tblH1')}</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>{t('taxation.tblH2')}</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>{t('taxation.tblH3')}</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>{t('taxation.tblH4')}</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>{t('taxation.r1c1')}</td>
                  <td style={{ padding: '15px' }}>{t('taxation.r1c2')}</td>
                  <td style={{ padding: '15px' }}>{t('taxation.r1c3')}</td>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.r1c4')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>{t('taxation.r2c1')}</td>
                  <td style={{ padding: '15px' }}>{t('taxation.r2c2')}</td>
                  <td style={{ padding: '15px' }}>{t('taxation.r2c3')}</td>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.r2c4')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>{t('taxation.r3c1')}</td>
                  <td style={{ padding: '15px' }}>{t('taxation.r3c2')}</td>
                  <td style={{ padding: '15px' }}>{t('taxation.r3c3')}</td>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.r3c4')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>{t('taxation.r4c1')}</td>
                  <td style={{ padding: '15px' }}>{t('taxation.r4c2')}</td>
                  <td style={{ padding: '15px' }}>{t('taxation.r4c3')}</td>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.r4c4')}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ textAlign: 'center', marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>{t('taxation.disclaimer')}</p>
        </div>
      </section>

      {/* Package Comparison Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('taxation.compTitle')}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                  <th style={{ padding: '15px', textAlign: 'left', minWidth: '150px' }}>{t('taxation.compH1')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>{t('taxation.compH2')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>{t('taxation.compH3')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px', backgroundColor: '#C6A969' }}>{t('taxation.compH4')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>{t('taxation.compH5')}</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.c1Desc')}</td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>{t('taxation.c1Val1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>{t('taxation.c1Val2')}</td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>{t('taxation.c1Val3')}</td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>{t('taxation.c1Val4')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.c2Desc')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c2Val1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.c3Desc')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c3Val3')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c3Val4')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.c4Desc')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c4Val4')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.c5Desc')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.c6Desc')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('taxation.c6Val1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('taxation.c6Val2')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c6Val3')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c6Val4')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.c7Desc')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('taxation.c7Val1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('taxation.c7Val2')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c7Val3')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c7Val4')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('taxation.c8Desc')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('taxation.c8Val1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('taxation.c8Val2')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('taxation.c8Val4')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">{t('taxation.whyTitle')}</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>{t('taxation.why1Title')}</h4>
              <p>{t('taxation.why1Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('taxation.why2Title')}</h4>
              <p>{t('taxation.why2Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('taxation.why3Title')}</h4>
              <p>{t('taxation.why3Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('taxation.why4Title')}</h4>
              <p>{t('taxation.why4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('taxation.faqTitle')}</h2>
          <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'left' }}>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('taxation.faq1Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('taxation.faq1A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('taxation.faq2Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('taxation.faq2A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('taxation.faq3Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('taxation.faq3A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('taxation.faq4Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('taxation.faq4A')}</p>
              </details>
            </div>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('taxation.faq5Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('taxation.faq5A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('taxation.faq6Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('taxation.faq6A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('taxation.faq7Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('taxation.faq7A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('taxation.faq8Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('taxation.faq8A')}</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>{t('taxation.ctaTitle')}</h2>
          <p>{t('taxation.ctaDesc')}</p>
          <Link to="/contact" className="btn cta-btn">{t('taxation.ctaBtn')}</Link>
        </div>
      </section>
    </div>
  );
};

export default Taxation;
