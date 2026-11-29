import SearchBar from './SearchBar';

const services = ['Видео', 'Картинки', 'Новости', 'Карты', 'Маркет', 'Переводчик', 'Эфир', 'ещё'];

/** Объединяет ссылки на сервисы, поиск и поясняющий текст под ним. */
function SearchSection() {
  return (
    <section className="search-section" aria-label="Поиск">
      <nav className="search-navigation" aria-label="Сервисы">
        {services.map((service) => (
          <a href="#" key={service}>
            {service}
          </a>
        ))}
      </nav>

      <SearchBar />

      <p className="search-hint">
        Найдётся всё. Например, <span>фаза луны сегодня</span>
      </p>
    </section>
  );
}

export default SearchSection;
