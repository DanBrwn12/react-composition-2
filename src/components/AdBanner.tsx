/** Отображает статический рекламный баннер между поиском и виджетами. */
function AdBanner() {
  return (
    <aside className="ad-banner" aria-label="Рекламный баннер">
      <span className="ad-label">Реклама</span>

      <div className="ad-title">ФОРСАЖ</div>

      <div className="ad-subtitle">ХОББС И ШОУ · В КИНО С 1 АВГУСТА</div>
    </aside>
  );
}

export default AdBanner;
