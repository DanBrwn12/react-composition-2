import NewsSection from './NewsSection';
import PromoBlock from './PromoBlock';
/** Распологает новости и промоблок в верхней области страницы */

function TopSection() {
  return (
    <header className="top-section">
      <NewsSection />
      <PromoBlock />
    </header>
  );
}

export default TopSection;
