import WidgetBlock from './WidgetBlock';

const visited = [
  {
    title: 'Недвижимость',
    description: 'о сталинках',
  },
  {
    title: 'Маркет',
    description: 'люстры и светильники',
  },
  {
    title: 'Авто.ру',
    description: 'привод 4×4 до 500 000',
  },
];

/** Показывает список популярных разделов и краткие подписи к ним. */
function VisitedWidget() {
  return (
    <WidgetBlock title="Посещаемое">
      <ul className="simple-list">
        {visited.map((item) => (
          <li key={item.title}>
            <a href="#">
              <strong>{item.title}</strong>
            </a>
            {' — '}
            {item.description}
          </li>
        ))}
      </ul>
    </WidgetBlock>
  );
}

export default VisitedWidget;
