import { Link } from 'react-router-dom';

/** Horizontal bar chart. Each item is { key, label, name, count, to }. `quiet` makes it secondary. */
export default function CountChart({ title, items, total, quiet }) {
  const max = Math.max(...items.map(({ count }) => count), 1);

  return (
    <section className="panel h-100">
      <h2>{title}</h2>
      <ul className={`count-chart ${quiet ? 'is-quiet' : ''}`}>
        {items.map(({ key, label, name = label, count, to }) => {
          const share = total ? Math.round((count / total) * 100) : 0;
          return (
            <li key={key}>
              <Link to={to} title={`${name}: ${count} of ${total} students (${share}%)`}>
                <span>{label}</span>
                <span className="count-track">
                  <span className="count-bar" style={{ width: `${(count / max) * 100}%` }} />
                  <span className="count-value">{count}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
