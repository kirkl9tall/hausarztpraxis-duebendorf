import Image from 'next/image';
import Link from 'next/link';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICE_GROUPS } from '@/data/services';

/* All services as one list. Each row has a window that opens while the row moves up the screen
   and when it is pointed at. This is done in CSS only (styles/sections.css): without support for
   scroll animations all windows are open. level: heading level of the groups. */
export default function ServiceIndex({ level = 3, renderDetails }) {
  const Group = `h${level}`;
  const Title = `h${level + 1}`;
  return (
    <div className="index">
      {SERVICE_GROUPS.map((group) => (
        <section key={group.title} className="indexGroup">
          <Group className="indexGroupTitle">{group.title}</Group>
          <ul role="list">
            {group.services.map((s) => (
              <li key={s.slug} id={renderDetails && !s.href ? s.slug : undefined} className={s.href ? 'row rowLink' : 'row'}>
                <div className="rowWindow">
                  <Image src={s.img} alt={s.imgAlt} fill loading="lazy" sizes="(max-width: 700px) 110px, 300px" />
                </div>
                <div className="rowText">
                  <Title>{s.href ? <Link href={s.href}>{s.title}</Link> : s.title}</Title>
                  <p>{s.text}</p>
                </div>
                {s.href && <ArrowRight className="rowArrow" size={22} aria-hidden="true" />}
                {renderDetails?.(s)}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
