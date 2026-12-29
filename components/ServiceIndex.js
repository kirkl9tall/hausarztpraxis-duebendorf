import Image from 'next/image';
import Link from 'next/link';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICE_GROUPS } from '@/data/services';

/* All services as one list. Each row has a window that opens while the row moves up the screen
   and when it is pointed at. This is done in CSS only (styles/sections.css): without support for
   scroll animations all windows are open. level: heading level of the groups.
   Without renderDetails the list is the short one of the homepage: a service without a page of its
   own links to its text on /leistungen. */
export default function ServiceIndex({ level = 3, renderDetails }) {
  const Group = `h${level}`;
  const Title = `h${level + 1}`;
  return (
    <div className={renderDetails ? 'index' : 'index indexShort'}>
      {SERVICE_GROUPS.map((group) => (
        <section key={group.title} className="indexGroup">
          <Group className="indexGroupTitle">{group.title}</Group>
          <ul role="list">
            {group.services.map((s) => {
              const href = s.href || (renderDetails ? undefined : `/leistungen#${s.slug}`);
              return (
              <li key={s.slug} id={renderDetails && !s.href ? s.slug : undefined} className={href ? 'row rowLink' : 'row'}>
                <div className="rowWindow">
                  <Image src={s.img} alt={s.imgAlt} fill loading="lazy" sizes="(max-width: 760px) 180px, 240px" />
                </div>
                <div className="rowText">
                  <Title>{href ? <Link href={href}>{s.title}</Link> : s.title}</Title>
                  <p>{s.text}</p>
                </div>
                {href && <ArrowRight className="rowArrow" size={22} aria-hidden="true" />}
                {renderDetails?.(s)}
              </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
