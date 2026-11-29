import WidgetBlock from './WidgetBlock';

/** Показывает температуру, символ погоды и прогноз на день. */
function WeatherWidget() {
  return (
    <WidgetBlock title="Погода">
      <div className="weather-content">
        <span className="weather-icon" aria-hidden="true">
          🌧️
        </span>

        <strong className="weather-temp">+17°</strong>

        <span>
          Утром +17,
          <br />
          днём +20
        </span>
      </div>
    </WidgetBlock>
  );
}

export default WeatherWidget;
