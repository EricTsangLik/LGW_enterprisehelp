'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

const WHATSAPP_NUMBER = '85268042463';

const EarlyBird: React.FC = () => {
  const { t } = useTranslation();

  const whatsappUrl = (messageKey: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t(messageKey))}`;

  const auditPlans = [
    {
      title: t('earlyBird.plan1Title'),
      original: t('earlyBird.plan1Original'),
      price: t('earlyBird.plan1Price'),
      sub: t('earlyBird.planSub'),
      target: t('earlyBird.plan1Target'),
      features: [t('earlyBird.plan1Feat1'), t('earlyBird.planFeatAudit'), t('earlyBird.planFeatTax'), t('earlyBird.planFeatSecretary')],
    },
    {
      title: t('earlyBird.plan2Title'),
      original: t('earlyBird.plan2Original'),
      price: t('earlyBird.plan2Price'),
      sub: t('earlyBird.planSub'),
      target: t('earlyBird.plan2Target'),
      features: [t('earlyBird.plan2Feat1'), t('earlyBird.planFeatAudit'), t('earlyBird.planFeatTax'), t('earlyBird.planFeatSecretary')],
    },
    {
      title: t('earlyBird.plan3Title'),
      original: t('earlyBird.plan3Original'),
      price: t('earlyBird.plan3Price'),
      sub: t('earlyBird.planSub'),
      target: t('earlyBird.plan3Target'),
      featured: true,
      features: [t('earlyBird.plan3Feat1'), t('earlyBird.planFeatAudit'), t('earlyBird.planFeatTax'), t('earlyBird.planFeatSecretary')],
    },
    {
      title: t('earlyBird.plan4Title'),
      original: t('earlyBird.plan4Original'),
      price: t('earlyBird.plan4Price'),
      sub: t('earlyBird.planSub'),
      target: t('earlyBird.plan4Target'),
      features: [t('earlyBird.plan4Feat1'), t('earlyBird.planFeatAudit'), t('earlyBird.planFeatTax'), t('earlyBird.planFeatSecretary')],
    },
  ];

  return (
    <div>
      <section className="hero hero-earlybird">
        <div className="container">
          <h1>{t('earlyBird.heroTitle')}</h1>
          <p>{t('earlyBird.heroDesc')}</p>
          <div className="earlybird-hero-actions">
            <a
              href={whatsappUrl('earlyBird.whatsappHero')}
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('earlyBird.heroCta')}
            </a>
            <a href="#earlybird-pricing" className="btn btn-secondary">
              {t('earlyBird.heroSecondary')}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('earlyBird.aboutTitle')}</h2>
          <p className="earlybird-section-lead">{t('earlyBird.aboutLead')}</p>
          <div className="earlybird-about-grid">
            <article className="earlybird-about-card">
              <p className="earlybird-about-label">{t('earlyBird.auditLabel')}</p>
              <h3>{t('earlyBird.auditTitle')}</h3>
              <p>{t('earlyBird.auditDesc')}</p>
              <ul className="features-list">
                <li>{t('earlyBird.auditPoint1')}</li>
                <li>{t('earlyBird.auditPoint2')}</li>
                <li>{t('earlyBird.auditPoint3')}</li>
                <li>{t('earlyBird.auditPoint4')}</li>
              </ul>
              <Link href="/Company-auditing" className="service-link">
                {t('earlyBird.auditLink')}
              </Link>
            </article>
            <article className="earlybird-about-card earlybird-about-card-gold">
              <p className="earlybird-about-label">{t('earlyBird.secretaryLabel')}</p>
              <h3>{t('earlyBird.secretaryTitle')}</h3>
              <p>{t('earlyBird.secretaryDesc')}</p>
              <ul className="features-list">
                <li>{t('earlyBird.secretaryPoint1')}</li>
                <li>{t('earlyBird.secretaryPoint2')}</li>
                <li>{t('earlyBird.secretaryPoint3')}</li>
                <li>{t('earlyBird.secretaryPoint4')}</li>
              </ul>
              <Link href="/Company-secretary" className="service-link">
                {t('earlyBird.secretaryLink')}
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-bg" id="earlybird-pricing">
        <div className="container">
          <h2 className="section-title">{t('earlyBird.pricingTitle')}</h2>
          <p className="earlybird-section-lead">{t('earlyBird.pricingLead')}</p>

          <article className="earlybird-gift-poster">
            <div className="earlybird-gift-poster-copy">
              <p className="earlybird-gift-kicker">{t('earlyBird.comboKicker')}</p>
              <h3>{t('earlyBird.comboTitle')}</h3>
              <p className="earlybird-gift-desc">{t('earlyBird.comboDesc')}</p>
              <ul className="features-list">
                <li>{t('secretary.compNominee')}</li>
                <li>{t('secretary.compRet')}</li>
              </ul>
            </div>
            <div className="earlybird-gift-poster-offer">
              <span className="earlybird-gift-original">{t('earlyBird.comboOriginal')}</span>
              <span className="earlybird-combo-free">{t('earlyBird.comboFree')}</span>
              <span className="earlybird-combo-worth">{t('earlyBird.comboWorth')}</span>
            </div>
          </article>

          <div className="pricing-grid earlybird-pricing-grid">
            {auditPlans.map((plan) => (
              <div key={plan.title} className={`pricing-card earlybird-pricing-card${plan.featured ? ' featured' : ''}`}>
                <span className="earlybird-card-badge">{t('earlyBird.cardBadge')}</span>
                <h3>{plan.title}</h3>
                <p className="earlybird-original-price">{plan.original}</p>
                <div className="price">
                  {plan.price}
                  <span>{plan.sub}</span>
                </div>
                <p>{plan.target}</p>
                <ul className="features-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl('earlyBird.whatsappPlan')}
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('earlyBird.btnSelect')}
                </a>
              </div>
            ))}
          </div>
          <p className="earlybird-disclaimer">{t('earlyBird.disclaimer')}</p>
        </div>
      </section>

      <section className="section" id="earlybird-audit-compare">
        <div className="container">
          <p className="earlybird-review-kicker">{t('earlyBird.auditCompareKicker')}</p>
          <h2 className="section-title">{t('taxation.compTitle')}</h2>
          <p className="earlybird-section-lead">{t('earlyBird.auditCompareLead')}</p>
          <div className="comparison-table-container">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>{t('taxation.compH1')}</th>
                  <th>{t('taxation.compH2')}</th>
                  <th>{t('taxation.compH3')}</th>
                  <th className="earlybird-compare-featured">{t('taxation.compH4')}</th>
                  <th>{t('taxation.compH5')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t('taxation.c1Desc')}</td>
                  <td>{t('taxation.c1Val1')}</td>
                  <td>{t('taxation.c1Val2')}</td>
                  <td>{t('taxation.c1Val3')}</td>
                  <td>{t('taxation.c1Val4')}</td>
                </tr>
                <tr>
                  <td>{t('taxation.c2Desc')}</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">✓</td>
                </tr>
                <tr>
                  <td>{t('taxation.c4Desc')}</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">{t('taxation.c4Val4')}</td>
                </tr>
                <tr>
                  <td>{t('taxation.c5Desc')}</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">✓</td>
                  <td className="earlybird-compare-yes">✓</td>
                </tr>
                <tr>
                  <td>{t('taxation.c6Desc')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c6Val1')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c6Val2')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c6Val3')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c6Val4')}</td>
                </tr>
                <tr>
                  <td>{t('taxation.c7Desc')}</td>
                  <td className="earlybird-compare-no">{t('taxation.c7Val1')}</td>
                  <td className="earlybird-compare-no">{t('taxation.c7Val2')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c7Val3')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c7Val4')}</td>
                </tr>
                <tr>
                  <td>{t('taxation.c8Desc')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c8Val1')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c8Val2')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c8Val3')}</td>
                  <td className="earlybird-compare-yes">{t('taxation.c8Val4')}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="earlybird-review-action">
            <Link href="/Company-auditing" className="btn">{t('earlyBird.auditCompareBtn')}</Link>
          </div>
        </div>
      </section>

      <section className="section section-bg" id="earlybird-secretary-compare">
        <div className="container">
          <p className="earlybird-review-kicker">{t('earlyBird.secretaryCompareKicker')}</p>
          <h2 className="section-title">{t('earlyBird.secretaryCompareTitle')}</h2>
          <p className="earlybird-section-lead">{t('earlyBird.secretaryCompareLead')}</p>
          <div className="comparison-table-container">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>{t('secretary.compH1')}</th>
                  <th className="earlybird-compare-featured">{t('secretary.compH2')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t('secretary.compNominee')}</td>
                  <td className="earlybird-compare-yes">✓</td>
                </tr>
                <tr>
                  <td>{t('secretary.compRet')}</td>
                  <td className="earlybird-compare-yes">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="earlybird-review-action">
            <Link href="/Company-secretary" className="btn">{t('earlyBird.secretaryCompareBtn')}</Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>{t('earlyBird.ctaTitle')}</h2>
          <p>{t('earlyBird.ctaDesc')}</p>
          <a
            href={whatsappUrl('earlyBird.whatsappCta')}
            className="btn cta-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('earlyBird.ctaBtn')}
          </a>
        </div>
      </section>
    </div>
  );
};

export default EarlyBird;
