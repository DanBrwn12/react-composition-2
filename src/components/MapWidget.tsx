import WidgetBlock from './WidgetBlock';

/** Отображает раздел карты с примером ссылки на расписания. */
function MapWidget() {
  return (
    <WidgetBlock title="Карта Германии">
      <a href="#" className="map-link">
        Расписания
      </a>
    </WidgetBlock>
  );
}

export default MapWidget;
