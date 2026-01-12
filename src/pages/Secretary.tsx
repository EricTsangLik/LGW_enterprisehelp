import React from 'react';
import { Link } from 'react-router-dom';

const Secretary: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero hero-secretary">
        <div className="container">
          <h1>公司秘書服務</h1>
          <p>
            根據香港公司條例，每家有限公司必須委任一名法定公司秘書。企業幫為您處理繁瑣的合規事務，確保您的公司時刻符合法規要求。
          </p>
          <Link to="/contact" className="btn btn-secondary">委任我們</Link>
        </div>
      </section>

      {/* Service Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">我們的秘書服務</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>週年申報表 (NAR1)</h3>
              <p>每年準時編製及提交週年申報表，確保公司註冊處紀錄更新，避免高昂的逾期罰款。</p>
            </div>
            <div className="service-card">
              <h3>公司資料變更</h3>
              <p>高效處理董事、秘書委任或辭職，以及註冊地址或公司名稱變更等法定通知及存檔。</p>
            </div>
            <div className="service-card">
              <h3>法定紀錄冊保管</h3>
              <p>妥善建立、更新及保管法定名冊（包括董事、成員、秘書及重要控制人登記冊），以備隨時查閱。</p>
            </div>
            <div className="service-card">
              <h3>股份轉讓及配發</h3>
              <p>專業處理股份轉讓文件、打釐印、編製買賣單據及發行新股的相關決議和申報。</p>
            </div>
            <div className="service-card">
              <h3>會議紀錄及決議</h3>
              <p>草擬標準及特別事項的董事會會議紀錄及股東大會決議案，確保公司決策符合法律程序。</p>
            </div>
            <div className="service-card">
              <h3>商業登記證更新</h3>
              <p>協助按時繳費並換領商業登記證，並在資料變更時及時通知稅務局商業登記署。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">轉名/委任流程</h2>
          <div className="process-flow">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>提交資料</h3>
              <p>提供現有公司資料及商業登記證。</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>文件查冊</h3>
              <p>我們查核公司過往紀錄是否齊全。</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>簽署文件</h3>
              <p>簽署委任表格及服務協議。</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>提交註冊處</h3>
              <p>向公司註冊處申報秘書變更。</p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>正式生效</h3>
              <p>我們正式成為您的公司秘書，開始服務。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Tables */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">秘書服務計劃</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>單次服務</h3>
              <div className="price">HK$500<span>/次</span></div>
              <p>適合只需要處理單一事項的公司</p>
              <ul className="features-list">
                <li>單次編製會議紀錄</li>
                <li>單次呈報公司變更</li>
                <li>不包括擔任名義秘書</li>
                <li>政府費用實報實銷</li>
              </ul>
              <Link to="/contact" className="btn">選擇此項</Link>
            </div>
            <div className="pricing-card featured">
              <h3>標準秘書套餐</h3>
              <div className="price">HK$2,000<span>/年</span></div>
              <p>最受歡迎！全方位的合規保障</p>
              <ul className="features-list">
                <li>出任公司名義秘書</li>
                <li>代交週年申報表 (NAR1)</li>
                <li>更新商業登記證 (BR)</li>
                <li>保管法定紀錄冊</li>
                <li>免費諮詢公司法例</li>
              </ul>
              <Link to="/contact" className="btn">選擇此項</Link>
            </div>
            <div className="pricing-card">
              <h3>尊尚秘書套餐</h3>
              <div className="price">HK$3,800<span>/年</span></div>
              <p>適合架構複雜或頻繁變更的公司</p>
              <ul className="features-list">
                <li>包含標準套餐所有服務</li>
                <li>無限次更改公司資料</li>
                <li>指定重要控制人 (SCR) 服務</li>
                <li>協助開設銀行戶口</li>
                <li>優先處理所有文件</li>
              </ul>
              <Link to="/contact" className="btn">選擇此項</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Package Comparison Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">秘書服務詳細比較</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                  <th style={{ padding: '15px', textAlign: 'left', minWidth: '150px' }}>服務項目</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>單次服務</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px', backgroundColor: '#C6A969' }}>標準秘書套餐 (熱門)</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>尊尚秘書套餐</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>出任公司名義秘書</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>代交週年申報表 (NAR1)</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>更新商業登記證 (BR)</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>保管法定紀錄冊</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>重要控制人 (SCR) 服務</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>需另加費</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>更改公司資料服務</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>單次收費</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>每項收費</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>無限次</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>協助開設銀行戶口</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>優先處理所有文件</td>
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
          <h2 className="section-title">為何選擇企業幫做秘書？</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>特許秘書專業監督</h4>
              <p>我們的服務由香港公司治理公會 (HKCGI) 會員監督，確保所有程序及文件嚴格符合《公司條例》的要求。我們為您把關，杜絕因行政疏忽而導致的法律風險。</p>
            </div>
            <div className="why-us-item">
              <h4>智能合規提醒系統</h4>
              <p>我們採用先進的客戶管理系統 (CRM)，自動追蹤每一家客戶的週年申報日和商業登記屆滿日。我們會提前發出提醒，確保您永遠不會因忘記截止日期而面臨檢控或罰款。</p>
            </div>
            <div className="why-us-item">
              <h4>電子化高效管理</h4>
              <p>我們推行全面的電子化文件管理。無論您身處何地，都可以通過電郵或雲端快速簽署和查閱公司文件，省卻郵寄和實體存儲的麻煩，提升營運效率。</p>
            </div>
            <div className="why-us-item">
              <h4>全方位企業支援</h4>
              <p>除了標準的秘書服務，我們還提供商標註冊、公證認證及銀行開戶協助等增值服務。我們是您企業發展路上的全能管家，隨時準備解決各類行政難題。</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>確保公司合規，從委任專業秘書開始</h2>
          <p>立即轉用企業幫，享受專業、高效的秘書服務。</p>
          <Link to="/contact" className="btn cta-btn">聯絡我們</Link>
        </div>
      </section>
    </div>
  );
};

export default Secretary;
