import Image from 'next/image';
import Link from 'next/link';
import { SITE, WEEK } from '@/data/siteData';
import { PhoneIcon, CalendarIcon } from '@/components/Icons';
import Today from '@/components/Today';

/* One photo for each open day, already cut to the tall shape of the windows */
const PHOTOS = {
  Mo: '/images/woche/montag-verband.webp',
  Di: '/images/woche/dienstag-blutprobe.webp',
  Do: '/images/woche/donnerstag-infusion.webp',
  Sa: '/images/woche/samstag-stethoskop.webp',
};

/* The week of the practice as a row of windows: open days show a room behind the glass,
   closed days have the blind down. Saturday is the widest, because few practices are open then. */
export default function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="heroInner">
        <div className="heroText">
          <h1>Ihre Hausarztpraxis in Dübendorf</h1>
          <p className="heroLead">Auch samstags für Sie da. Neue Patientinnen und Patienten jeden Alters sind willkommen.</p>
          <div className="btnRow">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary btnLarge"><CalendarIcon /> Termin buchen</a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline btnLarge"><PhoneIcon /> {SITE.phone}</a>
          </div>
          <p className="heroNote">
            <Link href="/leistungen/akutsprechstunde" className="textLink">Plötzlich krank?</Link> Wir suchen einen Termin so rasch wie möglich.
          </p>
        </div>

        <div className="week">
          <h2 className="srOnly">Öffnungszeiten</h2>
          <ul className="weekDays" role="list">
            {WEEK.map((d, i) => (
              <li key={d.short} className={`day ${d.open ? 'dayOpen' : 'dayClosed'} ${d.short === 'Sa' ? 'daySaturday' : ''}`} style={{ '--i': i }}>
                <div className="dayWindow">
                  {d.open
                    ? <Image src={PHOTOS[d.short]} alt="" fill quality={85} priority={d.short === 'Sa'} sizes={d.short === 'Sa' ? '(max-width: 760px) 300px, 512px' : '(max-width: 760px) 160px, 280px'} />
                    : <span>geschlossen</span>}
                </div>
                <p className="dayName">
                  <span className="dayLong">{d.name}</span><span className="dayShort" aria-hidden="true">{d.short}</span>
                  {d.open && <span className="srOnly"> geöffnet</span>}
                </p>
                <Today day={d.day} />
              </li>
            ))}
          </ul>
          <p className="weekHours"><strong>09:00–13:00 und 14:00–18:00</strong> <span>{SITE.hoursNote}</span></p>
        </div>
      </div>
    </section>
  );
}
