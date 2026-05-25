import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import Home from './pages/Home';
import Accounting from './pages/Accounting';
import Taxation from './pages/Taxation';
import Secretary from './pages/Secretary';
import Registration from './pages/Registration';
import Contact from './pages/Contact';
import './App.css';
import './i18n'; // import i18n configuration

const App: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="Company-account" element={<Accounting />} />
          <Route path="Company-auditing" element={<Taxation />} />
          <Route path="Company-secretary" element={<Secretary />} />
          <Route path="Company-registration" element={<Registration />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
