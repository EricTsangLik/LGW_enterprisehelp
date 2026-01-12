import React from 'react';
import { Link } from 'react-router-dom';

const Registration: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero hero-registration">
        <div className="container">
          <h1>成立公司服務</h1>
          <p>
            創業夢想，由此起航。企業幫提供一站式香港公司註冊服務，最快 1 天完成，助您迅速開展業務。
          </p>
          <Link to="/contact" className="btn btn-secondary">立即註冊</Link>
        </div>
      </section>

      {/* Service Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">全面註冊支援</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>公司名稱查冊</h3>
              <p>免費查核公司名稱是否可用，並提供專業建議以避免侵權風險或名稱過於相似而被拒絕。</p>
            </div>
            <div className="service-card">
              <h3>成立文件編製</h3>
              <p>編製專業的公司章程 (Articles of Association) 及法團成立表格 (NNC1)，確保條款符合股東利益。</p>
            </div>
            <div className="service-card">
              <h3>政府費用代繳</h3>
              <p>代收代付公司註冊費及商業登記費，我們直接與政府部門對接，省卻您排隊繳費的時間。</p>
            </div>
            <div className="service-card">
              <h3>綠盒套裝製作</h3>
              <p>提供精美綠盒，內含股票簿、法定紀錄冊、鋼印及簽名章，這是公司正式運作的必備工具。</p>
            </div>
            <div className="service-card">
              <h3>銀行開戶協助</h3>
              <p>根據您的業務性質推薦合適的銀行，協助預約開戶會議，並審閱所需文件以提高成功率。</p>
            </div>
            <div className="service-card">
              <h3>註冊地址服務</h3>
              <p>提供位於商業核心區的註冊地址，用於接收政府信件及提升公司形象，保護您的個人私隱。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">註冊流程 (最快 24 小時)</h2>
          <div className="process-flow">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>填寫表格</h3>
              <p>填寫網上申請表，提供擬用名稱及董事資料。</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>核實身份</h3>
              <p>提交身份證明文件及住址證明進行核實。</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>簽署文件</h3>
              <p>簽署法團成立表格及章程 (可電子簽署)。</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>提交申請</h3>
              <p>我們向政府提交申請並繳付費用。</p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>領取證書</h3>
              <p>成功註冊，領取公司註冊證書及商業登記證。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Tables */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">成立公司優惠計劃</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>基本註冊計劃</h3>
              <div className="price">HK$5,800<span>/起</span></div>
              <p>適合無需實體綠盒及地址的客戶</p>
              <ul className="features-list">
                <li>公司註冊及商業登記</li>
                <li>包含政府費用</li>
                <li>電子版證書 (CI & BR)</li>
                <li>電子版章程</li>
                <li>首年公司秘書服務</li>
              </ul>
              <Link to="/contact" className="btn">立即申請</Link>
            </div>
            <div className="pricing-card featured">
              <h3>綠盒套裝</h3>
              <div className="price">HK$6,500<span>/起</span></div>
              <p>包含實體綠盒，正規營運必備</p>
              <ul className="features-list">
                <li>包含基本計劃所有項目</li>
                <li>實體綠盒全套</li>
                <li>(鋼印、簽名章、股票簿)</li>
                <li>法定紀錄冊</li>
                <li>銀行開戶協助</li>
              </ul>
              <Link to="/contact" className="btn">立即申請</Link>
            </div>
            <div className="pricing-card">
              <h3>全面創業套裝</h3>
              <div className="price">HK$7,888<span>/起</span></div>
              <p>一站式服務，建立專業形象</p>
              <ul className="features-list">
                <li>包含綠盒套裝所有項目</li>
                <li>首年註冊地址服務</li>
                <li>代收政府及商業信件</li>
                <li>專人通知信件接收</li>
              </ul>
              <Link to="/contact" className="btn">立即申請</Link>
            </div>
          </div>
          <p style={{ textAlign: 'center', marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>* 政府費用 (商業登記費) 會隨政府政策調整，實報實銷。</p>
        </div>
      </section>

      {/* Package Comparison Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">成立公司計劃比較</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                  <th style={{ padding: '15px', textAlign: 'left', minWidth: '150px' }}>服務項目</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>基本註冊計劃</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px', backgroundColor: '#C6A969' }}>綠盒套裝 (推薦)</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>全面創業套裝</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>公司註冊及商業登記</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>包含政府費用</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>電子版證書 (CI & BR)</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>首年公司秘書服務</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>實體綠盒全套</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>銀行開戶協助</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>註冊地址服務</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>代收政府及商業信件</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">創業首選企業幫</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>極速電子註冊體驗</h4>
              <p>透過我們的「智方便」電子註冊系統，最快可於 24 小時內完成所有註冊程序。我們簡化繁瑣的文書工作，讓您可以專注於業務籌備，搶佔市場先機。</p>
            </div>
            <div className="why-us-item">
              <h4>明碼實價 絕無隱藏</h4>
              <p>我們深知創業者每一分錢都來之不易。我們的收費透明清晰，所有政府費用實報實銷，絕無任何隱藏條款或強制性附加服務，讓您預算更有把握。</p>
            </div>
            <div className="why-us-item">
              <h4>全方位創業後勤</h4>
              <p>註冊只是第一步。我們提供從銀行開戶、商標註冊、會計報稅到強積金設立的一站式後勤支援。我們是您創業路上的長期合作夥伴，伴您一同壯大。</p>
            </div>
            <div className="why-us-item">
              <h4>專業銀行開戶網絡</h4>
              <p>我們與香港多間主要銀行（包括匯豐、恒生、中銀等）及虛擬銀行建立了緊密聯繫。我們會根據您的業務模式預審文件，大幅提高銀行開戶的成功率。</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>踏出創業第一步</h2>
          <p>立即聯絡我們，開啟您的商業成功之路。</p>
          <Link to="/contact" className="btn cta-btn">免費諮詢</Link>
        </div>
      </section>
    </div>
  );
};

export default Registration;
