'use client';
import { useEffect, useRef, useState } from 'react';

/* A list whose photo frames are empty at first and fill one after the other, from the left, once
   the list is in sight. The photos are in the server HTML and visible: without JavaScript, with
   reduced motion or when the list is already in sight, nothing is hidden. */
export default function FillList({ className, children }) {
  const ref = useRef(null);
  const [state, setState] = useState('');

  useEffect(() => {
    const list = ref.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm || list.getBoundingClientRect().top < window.innerHeight) return undefined;
    setState('isEmpty');

    /* Browsers do not load a lazy photo that is fully clipped, so ask for it shortly before */
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      list.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
    }, { rootMargin: '1200px' });
    near.observe(list);

    let gone = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      /* Wait for the photos, but not longer than a moment */
      const photos = [...list.querySelectorAll('img')].map((img) => img.decode().catch(() => {}));
      await Promise.race([Promise.all(photos), new Promise((done) => { setTimeout(done, 1500); })]);
      if (!gone) setState('isEmpty isFilling');
    }, { threshold: 0.4 });
    observer.observe(list);
    return () => {
      gone = true;
      near.disconnect();
      observer.disconnect();
    };
  }, []);

  return <ul ref={ref} className={`${className} ${state}`} role="list">{children}</ul>;
}
