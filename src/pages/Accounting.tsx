import React from 'react';
import { Link } from 'react-router-dom';

const Accounting: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero hero-accounting">
        <div className="container">
          <h1>會計服務</h1>
          <p>
            準確的財務記錄是任何成功企業的支柱。在企業幫，我們提供全面的會計服務，讓您清晰了解財務狀況，專注業務發展。
          </p>
          <Link to="/contact" className="btn btn-secondary">立即開始</Link>
        </div>
      </section>

      {/* Service Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">我們的服務內容</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>專業簿記</h3>
              <p>每日、每週或每月的財務交易記錄，確保數據準確無誤。我們使用最新的會計軟件，確保數據安全與實時更新。</p>
            </div>
            <div className="service-card">
              <h3>財務報表編製</h3>
              <p>定期編製損益表、資產負債表和現金流量表，反映真實財務狀況，符合香港會計準則 (HKFRS)。</p>
            </div>
            <div className="service-card">
              <h3>管理會計報告</h3>
              <p>提供定制的管理報告，協助管理層進行數據分析，識別盈利趨勢與潛在風險。</p>
            </div>
            <div className="service-card">
              <h3>銀行調節</h3>
              <p>精確核對銀行賬目，確保公司內部記錄與銀行月結單一致，防止資金流失或未授權交易。</p>
            </div>
            <div className="service-card">
              <h3>應收/應付賬款管理</h3>
              <p>有效管理客戶發票追收和供應商付款安排，優化現金流轉週期。</p>
            </div>
            <div className="service-card">
              <h3>成本控制分析</h3>
              <p>深入分析企業運營支出，識別可節省成本的環節，提升整體盈利能力。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">服務流程</h2>
          <div className="process-flow">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>初步諮詢</h3>
              <p>了解您的業務性質和會計需求。</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>提交文件</h3>
              <p>您只需提供單據和銀行月結單。</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>會計處理</h3>
              <p>我們會計師進行入賬和核對。</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>報告審閱</h3>
              <p>編製草稿並與您確認數據。</p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>完成報告</h3>
              <p>發送最終財務報表及相關分析。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Tables */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">服務收費</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>初創起步方案</h3>
              <div className="price">HK$1,500<span>/年 起</span></div>
              <p>適合剛起步的初創公司</p>
              <ul className="features-list">
                <li>年交易量少於 100 筆</li>
                <li>基本財務報表</li>
                <li>基本稅務諮詢</li>
                <li>電郵支援</li>
              </ul>
              <Link to="/contact" className="btn">選擇方案</Link>
            </div>
            <div className="pricing-card">
              <h3>標準成長方案</h3>
              <div className="price">HK$2,500<span>/年 起</span></div>
              <p>適合業務穩步增長的公司</p>
              <ul className="features-list">
                <li>年交易量少於 700 筆</li>
                <li>完整財務報表</li>
                <li>銀行調節服務</li>
                <li>電話及電郵支援</li>
              </ul>
              <Link to="/contact" className="btn">選擇方案</Link>
            </div>
            <div className="pricing-card featured">
              <h3>成熟企業方案</h3>
              <div className="price">HK$9,800<span>/年 起</span></div>
              <p>適合交易頻繁的成熟企業</p>
              <ul className="features-list">
                <li>年交易量少於 2,000 筆</li>
                <li>全面財務及管理報告</li>
                <li>現金流分析</li>
                <li>優先支援服務</li>
              </ul>
              <Link to="/contact" className="btn">選擇方案</Link>
            </div>
            <div className="pricing-card">
              <h3>高量交易方案</h3>
              <div className="price">聯絡我們<span></span></div>
              <p>適合大型企業或高交易量業務</p>
              <ul className="features-list">
                <li>年交易量超過 2,000 筆</li>
                <li>專屬會計團隊</li>
                <li>每日/每週更新</li>
                <li>24/7 支援</li>
              </ul>
              <Link to="/contact" className="btn">選擇方案</Link>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="comparison-section" style={{ marginTop: '4rem' }}>
            <h2 className='section-title'>方案比較</h2>
            <div className="comparison-table-container">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>服務內容</th>
                    <th>初創起步</th>
                    <th>標準成長</th>
                    <th>成熟企業</th>
                    <th>高量交易</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>年交易量</td>
                    <td>&lt; 100 筆</td>
                    <td>&lt; 700 筆</td>
                    <td>&lt; 2,000 筆</td>
                    <td>&gt; 2,000 筆</td>
                  </tr>
                  <tr>
                    <td>財務報表頻率</td>
                    <td>年度</td>
                    <td>年度</td>
                    <td>年度</td>
                    <td>年度</td>
                  </tr>
                  <tr>
                    <td>銀行調節</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                    <td>✓</td>
                  </tr>
                  <tr>
                    <td>稅務諮詢</td>
                    <td>基本</td>
                    <td>全面</td>
                    <td>全面</td>
                    <td>高級策劃</td>
                  </tr>
                  <tr>
                    <td>管理報告</td>
                    <td>-</td>
                    <td>季度/年度</td>
                    <td>月度/季度/年度</td>
                    <td>定制</td>
                  </tr>
                  <tr>
                    <td>專屬客戶經理</td>
                    <td>-</td>
                    <td>-</td>
                    <td>✓</td>
                    <td>專屬團隊</td>
                  </tr>
                  <tr>
                    <td>支援服務</td>
                    <td>電郵</td>
                    <td>電話及電郵</td>
                    <td>優先支援</td>
                    <td>24/7 支援</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">為什麼選擇企業幫？</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>專業資格認證</h4>
              <p>我們的團隊由香港會計師公會 (HKICPA) 註冊會計師親自帶領及監督。所有會計準則均嚴格遵循最新的財務報告標準，確保您的賬目不僅準確，更具公信力。</p>
            </div>
            <div className="why-us-item">
              <h4>數據安全保密</h4>
              <p>我們深知財務數據對企業的重要性。因此，我們採用銀行級的加密技術儲存數據，並簽署嚴格的保密協議 (NDA)，確保您的商業機密滴水不漏。</p>
            </div>
            <div className="why-us-item">
              <h4>準時高效承諾</h4>
              <p>時間就是金錢。我們承諾按時交付月度及年度報告，助您從容應對報稅和審計期限。我們的雲端系統讓您可以隨時隨地查看財務狀況，掌握先機。</p>
            </div>
            <div className="why-us-item">
              <h4>主動式財務建議</h4>
              <p>我們不僅是記錄者，更是您的財務顧問。我們會定期審視您的財務狀況，主動提出成本控制和稅務優化的建議，與您的企業共同成長。</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>準備好優化您的財務管理了嗎？</h2>
          <p>立即聯繫我們，獲取免費的初步諮詢和報價。</p>
          <Link to="/contact" className="btn cta-btn">聯絡我們</Link>
        </div>
      </section>
    </div>
  );
};

export default Accounting;
