import React from 'react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('感謝您的留言。我們會盡快回覆您。');
  };

  return (
    <div className="container">
      <h1>聯絡我們</h1>
      <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
        我們隨時為您提供協助。如有任何關於我們服務的查詢，請隨時聯絡我們。
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        <div>
          <h2>保持聯繫</h2>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>地址</h3>
            <p>香港中環<br />商業道123號<br />商業廣場4樓123室</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>電話</h3>
            <p>(852) 1234 5678</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>電郵</h3>
            <p>info@enterprisehelp.com</p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#333' }}>辦公時間</h3>
            <p>星期一至星期五：上午 9:00 - 下午 6:00<br />星期六、星期日及公眾假期：休息</p>
          </div>
        </div>

        <div>
          <div style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '8px' }}>
            <h2>發送訊息給我們</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem' }}>姓名</label>
                <input type="text" id="name" required style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>電郵</label>
                <input type="email" id="email" required style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="service" style={{ display: 'block', marginBottom: '0.5rem' }}>感興趣的服務</label>
                <select id="service" style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}>
                  <option value="general">一般查詢</option>
                  <option value="accounting">會計服務</option>
                  <option value="taxation">稅務及審計</option>
                  <option value="secretary">公司秘書</option>
                  <option value="registration">成立公司</option>
                </select>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem' }}>訊息</label>
                <textarea id="message" rows={5} required style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}></textarea>
              </div>
              <button type="submit" className="btn" style={{ width: '100%' }}>發送訊息</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
