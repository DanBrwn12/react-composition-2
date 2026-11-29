import WidgetBlock from './WidgetBlock';
import ProgramRow from './ProgramRow';

const broadcasts = [
  {
    title: 'Управление как искусство',
    source: 'Успех',
  },
  {
    title: 'Ночь. Мир в это время',
    source: 'earthTV',
  },
  {
    title: 'Андрей Возн...',
    source: 'Совершенно секретно',
  },
];

/** Показывает список передач, доступных в эфире. */
function BroadcastWidget() {
  return (
    <WidgetBlock title="Эфир">
      <ul className="simple-list">
        {broadcasts.map((broadcast) => (
          <ProgramRow key={broadcast.title} {...broadcast} playing />
        ))}
      </ul>
    </WidgetBlock>
  );
}

export default BroadcastWidget;
