import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Accounting from './pages/Accounting';
import Taxation from './pages/Taxation';
import Secretary from './pages/Secretary';
import Registration from './pages/Registration';
import Contact from './pages/Contact';
import './App.css';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="accounting" element={<Accounting />} />
        <Route path="taxation" element={<Taxation />} />
        <Route path="secretary" element={<Secretary />} />
        <Route path="registration" element={<Registration />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
};

export default App;
