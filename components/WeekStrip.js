import { WEEK } from '@/data/siteData';
import Today from '@/components/Today';

/* The week in small: a tall bar for an open day, a short one for a closed day */
export default function WeekStrip() {
  return (
    <ul className="weekStrip" role="list">
      {WEEK.map((d) => (
        <li key={d.short} className={d.open ? 'isOpen' : undefined}>
          <span className="weekStripBar" aria-hidden="true" />
          <abbr title={d.name}>{d.short}</abbr>
          <span className="srOnly">{d.open ? 'geöffnet' : 'geschlossen'}</span>
          <Today day={d.day} />
        </li>
      ))}
    </ul>
  );
}
