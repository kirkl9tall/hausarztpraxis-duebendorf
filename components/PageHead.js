import Image from 'next/image';
import Link from 'next/link';

/* Top of every inner page. photo: { src, alt } */
export default function PageHead({ back, title, text, photo, portrait = false, children }) {
  return (
    <header className={`pageHead ${photo ? 'pageHeadPhoto' : ''}`}>
      <div className="wrap">
        <div className="pageHeadText">
          {back && <Link href={back[1]} className="backLink">← {back[0]}</Link>}
          <h1>{title}</h1>
          {text && <p>{text}</p>}
          {children}
        </div>
        {photo && (
          <div className={portrait ? 'headWindow headPortrait' : 'headWindow'}>
            <Image src={photo.src} alt={photo.alt} fill priority sizes={portrait ? '330px' : '(max-width: 900px) 92vw, 690px'} />
          </div>
        )}
      </div>
    </header>
  );
}
