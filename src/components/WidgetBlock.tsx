import type { ReactNode } from 'react';

interface WidgetBlockProps {
  title: string;
  children: ReactNode;
  badge?: string;
}

/** Создаёт общую обёртку виджета с заголовком и произвольным содержимым. */
function WidgetBlock({ title, children, badge }: WidgetBlockProps) {
  return (
    <section className="widget">
      <h2 className="widget-heading">
        <a href="#">{title}</a>

        {badge && <span className="widget-badge">{badge}</span>}
      </h2>

      {children}
    </section>
  );
}

export default WidgetBlock;
