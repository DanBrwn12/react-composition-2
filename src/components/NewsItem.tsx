interface NewsItemProps {
  icon: string;
  text: string;
  href: string;
}

/** Отображает одну новость с иконкой, текстом и ссылкой. */
function NewsItem({ icon, text, href }: NewsItemProps) {
  return (
    <li className="news-item">
      <span className="news-icon" aria-hidden="true">
        {icon}
      </span>

      <a href={href}>{text}</a>
    </li>
  );
}

export default NewsItem;
