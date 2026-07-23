'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

const Contact: React.FC = () => {
  const { t } = useTranslation();

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      service: formData.get('service'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        (e.target as HTMLFormElement).reset();
        alert(t('contact.btnSend', '感謝您的留言。我們會盡快回覆您。')); 
      } else {
        alert('Failed to send message. Please try again later.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (

      <div className="container">
      <h1>{t('contact.title')}</h1>
      <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
        {t('contact.desc')}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        <div>
          <h2>{t('contact.stayConnected')}</h2>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>{t('contact.addressTitle')}</h3>
            <p style={{ whiteSpace: 'pre-line' }}>{t('contact.addressVal')}</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>{t('contact.phoneTitle')}</h3>
            <p>{t('contact.phoneVal')}</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>{t('contact.emailTitle')}</h3>
            <p>{t('contact.emailVal')}</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>{t('contact.wechatTitle')}</h3>
            <p>{t('contact.wechatVal')}</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>{t('contact.hoursTitle')}</h3>
            <p style={{ whiteSpace: 'pre-line' }}>{t('contact.hoursVal')}</p>
          </div>
        </div>



        <div>
          <div style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '8px' }}>
            <h2>{t('contact.sendMessage')}</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem' }}>{t('contact.formName')}</label>
                <input type="text" id="name" name="name" required style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>{t('contact.formEmail')}</label>
                <input type="email" id="email" name="email" required style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="service" style={{ display: 'block', marginBottom: '0.5rem' }}>{t('contact.formService')}</label>
                <select id="service" name="service" style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}>
                  <option value="general">{t('contact.svcGeneral')}</option>
                  <option value="accounting">{t('contact.svcAcc')}</option>
                  <option value="taxation">{t('contact.svcTax')}</option>
                  <option value="secretary">{t('contact.svcSec')}</option>
                  <option value="registration">{t('contact.svcReg')}</option>
                </select>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem' }}>{t('contact.formMsg')}</label>
                <textarea id="message" name="message" rows={5} required style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="btn" style={{ width: '100%', opacity: isSubmitting ? 0.7 : 1 }}>
                {isSubmitting ? 'Sending...' : t('contact.btnSend')}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div style={{ marginTop: '4rem', marginBottom: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', color: '#2c3e50' }}>{t('contact.faqTitle')}</h2>
        <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'left' }}>
          <div>
            <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('contact.faq1Q')}</summary>
              <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('contact.faq1A')}</p>
            </details>
            <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('contact.faq2Q')}</summary>
              <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('contact.faq2A')}</p>
            </details>
            <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('contact.faq3Q')}</summary>
              <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('contact.faq3A')}</p>
            </details>
            <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('contact.faq4Q')}</summary>
              <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('contact.faq4A')}</p>
            </details>
          </div>
          <div>
            <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('contact.faq5Q')}</summary>
              <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('contact.faq5A')}</p>
            </details>
            <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('contact.faq6Q')}</summary>
              <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('contact.faq6A')}</p>
            </details>
            <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('contact.faq7Q')}</summary>
              <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('contact.faq7A')}</p>
            </details>
            <details style={{ marginBottom: '1.5rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
              <summary style={{ fontSize: '1.1rem', color: '#2c3e50', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}>{t('contact.faq8Q')}</summary>
              <p style={{ color: '#555', lineHeight: '1.6', margin: '1rem 0 0 0' }}>{t('contact.faq8A')}</p>
            </details>
          </div>
        </div>
      </div>
      </div>
    
  );
};

export default Contact;
