import WidgetBlock from './WidgetBlock';
import ProgramRow from './ProgramRow';

const shows = [
  {
    time: '02:00',
    title: 'ТНТ. Best',
    source: 'ТНТ International',
  },
  {
    time: '02:15',
    title: 'Джинглики',
    source: 'Карусель INT',
  },
  {
    time: '02:25',
    title: 'Наедине со всеми',
    source: 'Первый',
  },
];

/** Показывает телепрограмму с временем, названием и телеканалом. */
function TVSchedule() {
  return (
    <WidgetBlock title="Телепрограмма" badge="▶ Эфир">
      <ul className="simple-list">
        {shows.map((show) => (
          <ProgramRow key={show.time} {...show} />
        ))}
      </ul>
    </WidgetBlock>
  );
}

export default TVSchedule;
