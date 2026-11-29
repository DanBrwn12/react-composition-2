import NewsItem from './NewsItem';
import CurrencyRates from './CurrencyRates';

const news = [
  {
    icon: '🌐',
    text: 'Упростили получение автомобильных номеров',
    href: '#',
  },
  {
    icon: '📰',
    text: 'Туристическая организация прокомментировала происшествие',
    href: '#',
  },
  {
    icon: '⚖️',
    text: 'Суд закрыл дело о международном расследовании',
    href: '#',
  },
];

/** Показывает новостные вкладки, список новостей и рыночные показатели. */
function NewsSection() {
  return (
    <section className="news-section" aria-label="Новости">
      <div className="news-heading">
        <nav className="news-tabs" aria-label="Разделы новостей">
          <a href="#">Сейчас в СМИ</a>
          <a href="#">в Германии</a>
          <a href="#">Рекомендуем</a>
        </nav>

        <time className="news-date">31 июля, среда 02:32</time>
      </div>

      <ul className="news-list">
        {news.map((item) => (
          <NewsItem key={item.text} {...item} />
        ))}
      </ul>

      <CurrencyRates />
    </section>
  );
}

export default NewsSection;
