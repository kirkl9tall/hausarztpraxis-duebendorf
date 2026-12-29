import { SITE } from '@/data/siteData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';
import WeekStrip from '@/components/WeekStrip';

export default function BookingBox({ title = 'Termin buchen' }) {
  return (
    <section className="booking">
      <div>
        <h2>{title}</h2>
        <p>{SITE.address}<br />{SITE.hours}<br />{SITE.closed}<br /><strong>{SITE.hoursNote}</strong></p>
        <div className="btnRow">
          <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary"><CalendarIcon /> Online Termin buchen</a>
          <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline"><PhoneIcon /> {SITE.phone}</a>
        </div>
      </div>
      <WeekStrip />
    </section>
  );
}
