import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import WhatsAppButton from './WhatsAppButton';

const Layout: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="logo">
            <Link to="/">企業幫</Link>
          </div>
          <nav>
            <ul>
              <li><Link to="/">首頁</Link></li>
              <li><Link to="/accounting">會計服務</Link></li>
              <li><Link to="/taxation">稅務及審計</Link></li>
              <li><Link to="/secretary">秘書服務</Link></li>
              <li><Link to="/registration">成立公司</Link></li>
              <li><Link to="/contact">聯絡我們</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <WhatsAppButton />

      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} 企業幫. 版權所有.</p>
          <p>專業會計及秘書服務</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
