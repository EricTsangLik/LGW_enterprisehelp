import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import Home from './pages/Home';
import Accounting from './pages/Accounting';
import Taxation from './pages/Taxation';
import Secretary from './pages/Secretary';
import Registration from './pages/Registration';
import Contact from './pages/Contact';
import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';
import './App.css';
import './i18n'; // import i18n configuration

const App: React.FC = () => {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "Enterprise Ally 企業幫",
    "alternateName": "Enterprise Ally",
    "url": "https://www.eally.com.hk",
    "logo": "https://www.eally.com.hk/logo.png",
    "image": "https://www.eally.com.hk/logo.png",
    "telephone": "+852-12345678",
    "email": "info@eally.com.hk",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Hong Kong",
      "addressCountry": "HK"
    },
    "areaServed": "Hong Kong",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+852-12345678",
      "contactType": "customer service",
      "availableLanguage": ["English", "Chinese"]
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(businessSchema)}
        </script>
      </Helmet>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="Company-account" element={<Accounting />} />
          <Route path="Company-auditing" element={<Taxation />} />
          <Route path="blog" element={<BlogList />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="Company-secretary" element={<Secretary />} />
          <Route path="Company-registration" element={<Registration />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
