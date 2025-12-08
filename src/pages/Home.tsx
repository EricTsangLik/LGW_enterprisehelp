import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div>
      <section className="hero hero-home">
        <div className="container">
          <h1>歡迎來到企業幫</h1>
          <p className="hero-intro">
            您值得信賴的會計、稅務及公司秘書合作夥伴。
            我們簡化您的業務行政，讓您專注於業務增長。
          </p>
          <Link to="/contact" className="btn">
            免費諮詢
          </Link>
        </div>
      </section>

      <div className="container home-section">
        <h2 className="section-title">我們的專業服務</h2>
        
        <div className="service-grid">
          <div className="service-card">
            <h3>會計服務</h3>
            <p>根據您的業務需求量身定制的全面簿記和財務報告服務。</p>
            <Link to="/accounting" className="service-link">了解更多 &rarr;</Link>
          </div>

          <div className="service-card">
            <h3>稅務及審計</h3>
            <p>專業的稅務規劃和審計支援，確保合規並提高效率。</p>
            <Link to="/taxation" className="service-link">了解更多 &rarr;</Link>
          </div>

          <div className="service-card">
            <h3>公司秘書</h3>
            <p>專業的公司秘書服務，維護法定合規性。</p>
            <Link to="/secretary" className="service-link">了解更多 &rarr;</Link>
          </div>

          <div className="service-card">
            <h3>成立公司</h3>
            <p>為初創企業提供無縫的公司註冊和商業登記服務。</p>
            <Link to="/registration" className="service-link">了解更多 &rarr;</Link>
          </div>
        </div>

        {/* Company Intro Section - Split Layout */}
        <div className="company-intro">
          <div className="company-intro-image">
            {/* Image set via CSS background */}
          </div>
          <div className="company-intro-content">
            <div className="intro-item">
              <div className="intro-icon">▲</div>
              <p className="intro-text">
                企業幫擁有逾100名資深行業顧問組成的精英服務團隊，自建執業團隊配置，旗下擁有香港持牌秘書公司、會計師事務所、法稅專家，以及香港律師事務所，為全球投資者提供戰略級的香港商業解決方案。
              </p>
            </div>
            <div className="intro-item">
              <div className="intro-icon">▲</div>
              <p className="intro-text">
                「粵港澳雙總部」運營模式，實體運營，確保服務合規性與客戶資產安全性。
              </p>
            </div>
            <div className="intro-item">
              <div className="intro-icon">▲</div>
              <p className="intro-text">
                跨境法稅智囊體系，戰略合作網絡覆蓋香港註冊律師事務所及國際會計機構，創設跨境雙向法律支援系統，涵蓋商業仲裁、企業併購、知識產權等17個專業領域，實現企業跨境業務的全面升級。
              </p>
            </div>
          </div>
        </div>

        <section className="why-us-home">
          <h2 className="section-title">為什麼選擇企業幫？</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>專業知識</h4>
              <p>我們的團隊由擁有多年行業經驗的合資格會計師和特許秘書組成。</p>
            </div>
            <div className="why-us-item">
              <h4>量身定制方案</h4>
              <p>我們了解每家企業都是獨一無二的。我們提供定制解決方案以滿足您的特定運營需求。</p>
            </div>
            <div className="why-us-item">
              <h4>合規保證</h4>
              <p>我們熟悉最新的本地法規，確保您不會錯過任何截止日期或法定要求，讓您無後顧之憂。</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
