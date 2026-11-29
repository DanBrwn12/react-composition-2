/** Отображает логотип, поле поиска и кнопку без реализации поиска. */
function SearchBar() {
  return (
    <div className="search-bar">
      <div className="search-logo" aria-label="Яндекс">
        <span>Я</span>ндекс
      </div>

      <div className="search-input-row">
        <input type="search" aria-label="Поисковый запрос" />

        <button type="button">Найти</button>
      </div>
    </div>
  );
}

export default SearchBar;
