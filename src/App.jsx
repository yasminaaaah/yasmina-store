import React from 'react';

export default function App() {
  return (
    <div dir="rtl" className="app">
      <header className="header">
        <div className="logo">ياسمينة</div>
        <nav>
          <a href="#home">الرئيسية</a>
          <a href="#categories">الأقسام</a>
          <a href="#books">الكتب</a>
        </nav>
        <button className="cart">سلة المشتريات ♡</button>
      </header>

      <main>
        <section className="hero" id="home">
          <span className="eyebrow">YASMINA BOOKSTORE</span>
          <h1>لأن لكل كتاب حكاية،<br />
            اختر حكاية تشبهك.</h1>
          <p>
            بين صفحات الكتب حكايات كثيرة،
            وربما تنتظرك حكايتك القادمة هنا.
          </p>
          <a className="shop-button" href="#books">
            اكتشف الكتب
          </a>
        </section>

        <section className="categories" id="categories">
          <h2>تصفّحي حسب القسم</h2>
          <div className="category-grid">
            <div>روايات عربية</div>
            <div>روايات مترجمة</div>
            <div>تنمية بشرية</div>
            <div>كتب دينية</div>
          </div>
        </section>

        <section className="books" id="books">
          <h2>اختاري حكايتك القادمة</h2>
          <p>قريبًا ستجدين هنا مجموعة الكتب المتاحة.</p>
        </section>
      </main>

      <footer>
        ياسمينة | YASMINA
        <p>لأن لكل كتاب حكاية، اختر حكاية تشبهك.</p>
      </footer>
    </div>
  );
}
