import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageLayout from '../components/PageLayout';

const Secretary: React.FC = () => {
  const { t } = useTranslation();

  return (
    <PageLayout
      seoTitle={t('secretary.title')}
      description={t('secretary.desc')}
      canonicalUrl="/Company-secretary"
    >
      <div>
      {/* Hero Section */}
      <section className="hero hero-secretary">
        <div className="container">
          <h1>{t('secretary.title')}</h1>
          <p>{t('secretary.desc')}</p>
          <Link to="/contact" className="btn btn-secondary">{t('secretary.startNow')}</Link>
        </div>
      </section>

      {/* Service Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('secretary.servicesTitle')}</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>{t('secretary.svc1Title')}</h3>
              <p>{t('secretary.svc1Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('secretary.svc2Title')}</h3>
              <p>{t('secretary.svc2Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('secretary.svc3Title')}</h3>
              <p>{t('secretary.svc3Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('secretary.svc4Title')}</h3>
              <p>{t('secretary.svc4Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('secretary.svc5Title')}</h3>
              <p>{t('secretary.svc5Desc')}</p>
            </div>
            <div className="service-card">
              <h3>{t('secretary.svc6Title')}</h3>
              <p>{t('secretary.svc6Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Tables */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('secretary.pricingTitle')}</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>{t('secretary.plan1Title')}</h3>
              <div className="price">{t('secretary.plan1Price')}<span>{t('secretary.plan1Sub')}</span></div>
              <p>{t('secretary.plan1Target')}</p>
              <ul className="features-list">
                <li>{t('secretary.plan1Feat1')}</li>
                <li>{t('secretary.plan1Feat2')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('secretary.btnSelect')}</Link>
            </div>
            <div className="pricing-card featured">
              <h3>{t('secretary.plan2Title')}</h3>
              <div className="price">{t('secretary.plan2Price')}<span>{t('secretary.plan2Sub')}</span></div>
              <p>{t('secretary.plan2Target')}</p>
              <ul className="features-list">
                <li>{t('secretary.plan2Feat1')}</li>
                <li>{t('secretary.plan2Feat2')}</li>
                <li style={{ whiteSpace: 'pre-line' }}>{t('secretary.plan2Feat3')}</li>
                <li>{t('secretary.plan2Feat4')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('secretary.btnSelect')}</Link>
            </div>
            <div className="pricing-card">
              <h3>{t('secretary.plan3Title')}</h3>
              <div className="price">{t('secretary.plan3Price')}<span>{t('secretary.plan3Sub')}</span></div>
              <p>{t('secretary.plan3Target')}</p>
              <ul className="features-list">
                <li>{t('secretary.plan3Feat1')}</li>
                <li style={{ whiteSpace: 'pre-line' }}>{t('secretary.plan3Feat2')}</li>
                <li>{t('secretary.plan3Feat3')}</li>
                <li>{t('secretary.plan3Feat4')}</li>
              </ul>
              <Link to="/contact" className="btn">{t('secretary.btnSelect')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Package Comparison Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('secretary.compTitle')}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                  <th style={{ padding: '15px', textAlign: 'left', minWidth: '150px' }}>{t('secretary.compH1')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>{t('secretary.compH2')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px', backgroundColor: '#C6A969' }}>{t('secretary.compH3')}</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>{t('secretary.compH4')}</th>
                </tr>
              </thead>
              <tbody>
              <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.compRet')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.compBR')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.compNominee')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('secretary.compNominee1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.compUpdateBR')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('secretary.compUpdateBR1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.compKeepReg')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('secretary.compKeepReg1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>

                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.compChange')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('secretary.compChange1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('secretary.compChange2')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('secretary.compChange3')}</td>
                </tr>

                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.compSCR')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('secretary.compSCR1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>{t('secretary.compSCR2')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>

                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.compPriority')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('secretary.compPriority1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>{t('secretary.compPriority1')}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#C6A969' }}>✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Single Charge Items */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('secretary.singleTitle')}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                  <th style={{ padding: '15px', textAlign: 'left' }}>{t('secretary.singleH1')}</th>
                  <th style={{ padding: '15px', textAlign: 'right' }}>{t('secretary.singleH2')}</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s1')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s1P')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s2')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s2P')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s3')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s3P')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s4')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s4P')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s5')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s5P')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s6')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s6P')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s10')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s10P')}</td>
                  
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s11')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s11P')}</td>
                  
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s7')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s7P')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s8')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s8P')}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s9')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s9P')}</td>
                </tr>

                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s12')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s12P')}</td>
                </tr>

                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{t('secretary.s13')}</td>
                  <td style={{ padding: '15px', textAlign: 'right', color: '#C6A969', fontWeight: 'bold' }}>{t('secretary.s13p')}</td>
                  
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">{t('secretary.whyTitle')}</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>{t('secretary.why1Title')}</h4>
              <p>{t('secretary.why1Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('secretary.why2Title')}</h4>
              <p>{t('secretary.why2Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('secretary.why3Title')}</h4>
              <p>{t('secretary.why3Desc')}</p>
            </div>
            <div className="why-us-item">
              <h4>{t('secretary.why4Title')}</h4>
              <p>{t('secretary.why4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('secretary.faqTitle')}</h2>
          <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'left' }}>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('secretary.faq1Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('secretary.faq1A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('secretary.faq2Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('secretary.faq2A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('secretary.faq3Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('secretary.faq3A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('secretary.faq4Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('secretary.faq4A')}</p>
              </details>
            </div>
            <div>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('secretary.faq5Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('secretary.faq5A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('secretary.faq6Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('secretary.faq6A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('secretary.faq7Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('secretary.faq7A')}</p>
              </details>
              <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
                <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('secretary.faq8Q')}</summary>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('secretary.faq8A')}</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>{t('secretary.ctaTitle')}</h2>
          <p>{t('secretary.ctaDesc')}</p>
          <Link to="/contact" className="btn cta-btn">{t('secretary.ctaBtn')}</Link>
        </div>
      </section>
    </div>
    </PageLayout>
  );
};

export default Secretary;
