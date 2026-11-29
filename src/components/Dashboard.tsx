import WeatherWidget from './WeatherWidget';
import VisitedWidget from './VisitedWidget';
import MapWidget from './MapWidget';
import TVSchedule from './TVSchedule';
import BroadcastWidget from './BroadcastWidget';

/** Группирует нижние информационные виджеты в три колонки. */
function Dashboard() {
  return (
    <section className="dashboard" aria-label="Информационные разделы">
      <div className="dashboard-column">
        <WeatherWidget />
        <VisitedWidget />
      </div>

      <div className="dashboard-column">
        <MapWidget />
        <TVSchedule />
      </div>

      <div className="dashboard-column">
        <BroadcastWidget />
      </div>
    </section>
  );
}

export default Dashboard;
