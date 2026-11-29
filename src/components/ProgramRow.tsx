interface ProgramRowProps {
  title: string;
  source: string;
  time?: string;
  playing?: boolean;
}

/** Отображает одну передачу с необязательным временем или значком воспроизведения. */
function ProgramRow({ title, source, time, playing = false }: ProgramRowProps) {
  return (
    <li className="program-row">
      {time && <time className="program-time">{time}</time>}

      {playing && (
        <span className="play-icon" aria-hidden="true">
          ▶
        </span>
      )}

      <a href="#" className="program-title">
        {title}
      </a>

      <span className="program-source">{source}</span>
    </li>
  );
}

export default ProgramRow;
