import React from 'react';
import { Link } from 'react-router-dom';

const Taxation: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero hero-taxation">
        <div className="container">
          <h1>稅務及審計服務</h1>
          <p>
            企業幫助您輕鬆應對複雜的稅務條例，確保合規並優化稅務效益。我們與獨立核數師合作，提供一站式審計支援。
          </p>
          <Link to="/contact" className="btn btn-secondary">專業諮詢</Link>
        </div>
      </section>

      {/* Service Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">我們的服務範疇</h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>利得稅申報</h3>
              <p>為公司編製及提交利得稅報稅表，精確計算應評稅利潤，並利用所有可行的扣除項目及免稅額，減輕稅務負擔。</p>
            </div>
            <div className="service-card">
              <h3>稅務規劃建議</h3>
              <p>提供前瞻性的稅務規劃方案，分析不同業務架構的稅務影響，協助企業在合規框架下提升稅務效率。</p>
            </div>
            <div className="service-card">
              <h3>僱主報稅表申報</h3>
              <p>協助填寫及提交僱主薪酬及退休金報稅表 (Form 56B/56F)，確保員工薪俸稅申報準確無誤。</p>
            </div>
            <div className="service-card">
              <h3>稅務調查支援</h3>
              <p>若遇上稅務局調查或實地審核，我們擁有豐富經驗代表您與稅局溝通，妥善處理查詢及反對評稅。</p>
            </div>
            <div className="service-card">
              <h3>法定審計統籌</h3>
              <p>根據公司條例及會計準則，編製法定財務報表，並協調獨立核數師進行審計，確保過程順暢。</p>
            </div>
            <div className="service-card">
              <h3>個人報稅服務</h3>
              <p>為公司董事及東主提供個人入息課稅計算及申報服務，包括薪俸稅及物業稅的綜合計算。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">審計及報稅流程</h2>
          <div className="process-flow">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>資料收集</h3>
              <p>收集年度財務報表及相關單據。</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>賬目審閱</h3>
              <p>整理賬目並編製法定財務報表。</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>審計工作</h3>
              <p>獨立核數師進行審計程序。</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>稅務計算</h3>
              <p>計算應繳稅款及填寫報稅表。</p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>簽署提交</h3>
              <p>董事簽署後提交至稅務局。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Price Tables */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">會計及審計服務收費表</h2>
          <p style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem auto' }}>
            我們的收費主要取決於公司的年度營業額及賬目交易量。以下收費包含會計理賬、財務報表編製及法定審計統籌。
          </p>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>微型企業 / 休眠公司</h3>
              <div className="price">HK$1,000<span>/起</span></div>
              <p>適合無業務營運或初創企業</p>
              <ul className="features-list">
                <li>營業額：HK$200萬以下</li>
                <li>包含「零」申報服務</li>
                <li>會計理賬服務</li>
                <li>法定審計統籌</li>
                <li>稅務計算及申報</li>
              </ul>
              <Link to="/contact" className="btn">立即預約</Link>
            </div>

            <div className="pricing-card featured">
              <h3>中小型企業</h3>
              <div className="price">HK$5,000<span>/起</span></div>
              <p>適合穩定營運中公司</p>
              <ul className="features-list">
                <li>營業額：HK$200萬 - 500萬</li>
                <li>交易量：全年 1,000 筆以下</li>
                <li>完整會計賬目編製</li>
                <li>法定審計統籌</li>
                <li>稅務優化建議</li>
              </ul>
              <Link to="/contact" className="btn">立即預約</Link>
            </div>

            <div className="pricing-card">
              <h3>發展中企業</h3>
              <div className="price">HK$8,000<span>/起</span></div>
              <p>適合業務快速增長公司</p>
              <ul className="features-list">
                <li>營業額：HK$500萬 - 1,000萬</li>
                <li>交易量：全年 2,000 筆以下</li>
                <li>詳細財務分析報告</li>
                <li>法定審計統籌</li>
                <li>全面稅務規劃</li>
              </ul>
              <Link to="/contact" className="btn">立即預約</Link>
            </div>
          </div>
          
          <div style={{ marginTop: '3rem', overflowX: 'auto' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #eee' }}>
                  <th style={{ padding: '15px', textAlign: 'left' }}>服務級別</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>年度營業額 (HKD)</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>全年交易筆數</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>參考收費 (HKD)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>級別 A (微型/休眠)</td>
                  <td style={{ padding: '15px' }}>$200萬 以下</td>
                  <td style={{ padding: '15px' }}>500 筆以下</td>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>$1,000 起</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>級別 B</td>
                  <td style={{ padding: '15px' }}>$100萬 - $500萬</td>
                  <td style={{ padding: '15px' }}>1000 筆以下</td>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>$5,000 起</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>級別 D</td>
                  <td style={{ padding: '15px' }}>$500萬 - $1,000萬</td>
                  <td style={{ padding: '15px' }}>2,000 筆以下</td>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>$8,000 起</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px' }}>級別 E</td>
                  <td style={{ padding: '15px' }}>$1,000萬 以上</td>
                  <td style={{ padding: '15px' }}>2,000 筆以上</td>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>另行報價</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ textAlign: 'center', marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>* 最終收費需視乎賬目複雜程度、單據完整性及是否需要處理外幣交易等因素而定。</p>
        </div>
      </section>

      {/* Package Comparison Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">服務計劃詳細比較</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                  <th style={{ padding: '15px', textAlign: 'left', minWidth: '150px' }}>服務項目</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>微型企業 / 休眠</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px', backgroundColor: '#C6A969' }}>中小型企業 (熱門)</th>
                  <th style={{ padding: '15px', textAlign: 'center', minWidth: '120px' }}>發展中企業</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>適用對象</td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>初創 / 休眠公司</td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>穩定營運中</td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>業務快速增長</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>利得稅報稅表申報</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>會計理賬服務</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓ (如適用)</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>法定財務報表編製</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓ (詳細版)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>法定審計統籌</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>稅務優化建議</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>基本</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>全面</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>深度規劃</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>稅務局信件處理</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>優先處理</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>優先處理</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>專屬會計主任跟進</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#ccc' }}>-</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#27ae60' }}>✓ (資深主任)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-bg">
        <div className="container">
          <h2 className="section-title">為什麼信任我們的稅務服務？</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <h4>資深稅務專家團隊</h4>
              <p>我們的團隊由前稅務局主任及資深會計師組成，對香港稅制有深入的了解。我們緊貼最新的稅務條例修訂，確保您的企業能充分享受各項稅務優惠。</p>
            </div>
            <div className="why-us-item">
              <h4>一站式審計無憂</h4>
              <p>我們與多間經驗豐富的執業會計師事務所（CPA Firms）保持長期合作關係。從會計理賬到安排法定審計，我們提供無縫對接，讓您無需費心協調不同服務方。</p>
            </div>
            <div className="why-us-item">
              <h4>積極應對稅務挑戰</h4>
              <p>面對稅務局的查詢或實地審核，我們會第一時間為您分析形勢，制定應對策略，並代表您進行專業溝通，最大程度降低潛在的稅務風險和罰款。</p>
            </div>
            <div className="why-us-item">
              <h4>透明且合理的收費</h4>
              <p>我們堅持收費透明，絕無隱藏費用。在開始工作前，我們會根據您的業務量和複雜程度提供清晰的報價，確保您獲得物超所值的專業服務。</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>別讓稅務問題成為您的負擔</h2>
          <p>立即預約免費稅務評估，讓我們為您規劃最佳稅務方案。</p>
          <Link to="/contact" className="btn cta-btn">預約評估</Link>
        </div>
      </section>
    </div>
  );
};

export default Taxation;
