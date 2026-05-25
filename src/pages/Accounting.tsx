import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Accounting: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero Section */}
      <section className="hero hero-accounting">
        <div className="container">
          <h1>{t('accounting.title')}</h1>
          <p style={{ whiteSpace: 'pre-line' }}>{t('accounting.desc')}</p>
          <Link to="/contact" className="btn btn-secondary">{t('accounting.startNow')}</Link>
        </div>
      </section>

      {/* Service Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('accounting.servicesTitle')}</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>{t('accounting.svc1Title')}</h3>
              <p>{t('accounting.svc1Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('accounting.svc2Title')}</h3>
              <p>{t('accounting.svc2Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('accounting.svc3Title')}</h3>
              <p>{t('accounting.svc3Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('accounting.svc4Title')}</h3>
              <p>{t('accounting.svc4Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('accounting.svc5Title')}</h3>
              <p>{t('accounting.svc5Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('accounting.svc6Title')}</h3>
              <p>{t('accounting.svc6Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">{t('accounting.processTitle')}</h2>
          <div className="process-flow">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>{t('accounting.proc1Title')}</h3>
              <p>{t('accounting.proc1Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>{t('accounting.proc2Title')}</h3>
              <p>{t('accounting.proc2Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>{t('accounting.proc3Title')}</h3>
              <p>{t('accounting.proc3Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>{t('accounting.proc4Title')}</h3>
              <p>{t('accounting.proc4Desc')}</p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>{t('accounting.proc5Title')}</h3>
              <p>{t('accounting.proc5Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Tables */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('accounting.pricingTitle')}</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>{t('accounting.plan1Title')}</h3>
              <div className="price">{t('accounting.plan1Price')}<span>{t('accounting.plan1Sub')}</span></div>
              <p>{t('accounting.plan1Target')}</p>
              <ul className="features-list">
                <li>{t('accounting.plan1Feat1')}</li>
                <li>{t('accounting.plan1Feat2')}</li>
                <li>{t('accounting.plan1Feat3')}</li>
                <li>{t('accounting.plan1Feat4')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('accounting.btnSelect')}</Link>
            </div>
            <div className="pricing-card">
              <h3>{t('accounting.plan2Title')}</h3>
              <div className="price">{t('accounting.plan2Price')}<span>{t('accounting.plan2Sub')}</span></div>
              <p>{t('accounting.plan2Target')}</p>
              <ul className="features-list">
                <li>{t('accounting.plan2Feat1')}</li>
                <li>{t('accounting.plan2Feat2')}</li>
                <li>{t('accounting.plan2Feat3')}</li>
                <li>{t('accounting.plan2Feat4')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('accounting.btnSelect')}</Link>
            </div>
            <div className="pricing-card featured">
              <h3>{t('accounting.plan3Title')}</h3>
              <div className="price">{t('accounting.plan3Price')}<span>{t('accounting.plan3Sub')}</span></div>
              <p>{t('accounting.plan3Target')}</p>
              <ul className="features-list">
                <li>{t('accounting.plan3Feat1')}</li>
                <li>{t('accounting.plan3Feat2')}</li>
                <li>{t('accounting.plan3Feat3')}</li>
                <li>{t('accounting.plan3Feat4')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('accounting.btnSelect')}</Link>
            </div>
            <div className="pricing-card">
              <h3>{t('accounting.plan4Title')}</h3>
              <div className="price">{t('accounting.plan4Price')}<span>{t('accounting.plan4Sub')}</span></div>
              <p>{t('accounting.plan4Target')}</p>
              <ul className="features-list">
                <li>{t('accounting.plan4Feat1')}</li>
                <li>{t('accounting.plan4Feat2')}</li>
                <li>{t('accounting.plan4Feat3')}</li>
                <li>{t('accounting.plan4Feat4')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('accounting.btnSelect')}</Link>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="comparison-section" style={{ marginTop: '4rem' }}>
            <h2 className='section-title'>{t('accounting.compTitle')}</h2>
            <div className="comparison-table-container">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>{t('accounting.compH1')}</th>
                    <th>{t('accounting.compH2')}</th>
                    <th>{t('accounting.compH3')}</th>
                    <th>{t('accounting.compH4')}</th>
                    <th>{t('accounting.compH5')}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{t('accounting.compVol')}</td>
                    <td>{t('accounting.compVol1')}</td>
                    <td>{t('accounting.compVol2')}</td>
                    <td>{t('accounting.compVol3')}</td>
                    <td>{t('accounting.compVol4')}</td>
                  </tr>
                  <tr>
                    <td>{t('accounting.compFreq')}</td>
                    <td>{t('accounting.compFreqVal')}</td>
                    <td>{t('accounting.compFreqVal')}</td>
                    <td>{t('accounting.compFreqVal')}</td>
                    <td>{t('accounting.compFreqVal')}</td>
                  </tr>
                  <tr>
                    <td>{t('accounting.compBank')}</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                  </tr>
                  <tr>
                    <td>{t('accounting.compTax')}</td>
                    <td>{t('accounting.compTax1')}</td>
                    <td>{t('accounting.compTax2')}</td>
                    <td>{t('accounting.compTax3')}</td>
                    <td>{t('accounting.compTax4')}</td>
                  </tr>
                  <tr>
                    <td>{t('accounting.compMgmt')}</td>
                    <td>{t('accounting.compMgmt1')}</td>
                    <td>{t('accounting.compMgmt2')}</td>
                    <td>{t('accounting.compMgmt3')}</td>
                    <td>{t('accounting.compMgmt4')}</td>
                  </tr>
                  <tr>
                    <td>{t('accounting.compMgr')}</td>
                    <td>{t('accounting.compMgr1')}</td>
                    <td>{t('accounting.compMgr2')}</td>
                    <td>{t('accounting.compMgr3')}</td>
                    <td>{t('accounting.compMgr4')}</td>
                  </tr>
                  <tr>
                    <td>{t('accounting.compSupport')}</td>
                    <td>{t('accounting.compSupport1')}</td>
                    <td>{t('accounting.compSupport2')}</td>
                    <td>{t('accounting.compSupport3')}</td>
                    <td>{t('accounting.compSupport4')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">{t('accounting.whyTitle')}</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>{t('accounting.why1Title')}</h4>
              <p>{t('accounting.why1Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('accounting.why2Title')}</h4>
              <p>{t('accounting.why2Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('accounting.why3Title')}</h4>
              <p>{t('accounting.why3Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('accounting.why4Title')}</h4>
              <p>{t('accounting.why4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('accounting.faqTitle')}</h2>
          <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'left' }}>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('accounting.faq1Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('accounting.faq1A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('accounting.faq2Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('accounting.faq2A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('accounting.faq3Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('accounting.faq3A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('accounting.faq4Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('accounting.faq4A')}</p>
              </details>
            </div>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('accounting.faq5Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('accounting.faq5A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('accounting.faq6Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('accounting.faq6A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('accounting.faq7Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('accounting.faq7A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('accounting.faq8Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('accounting.faq8A')}</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>{t('accounting.ctaTitle')}</h2>
          <p>{t('accounting.ctaDesc')}</p>
          <Link to="/contact" className="btn cta-btn">{t('accounting.ctaBtn')}</Link>
        </div>
      </section>
    </div>
  );
};

export default Accounting;
