'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* The page opens like the windows of the hero: a blind goes up in front of photos and cards, texts come
   up behind an edge, and the bars of the week grow from the ground, Monday first.
   Everything is visible without this script: it only hides what is still
   below the screen, and it does nothing for visitors who asked for less motion.
   The windows of the service list (.rowWindow) already open in CSS and are left out. */
const PHOTOS = '.aboutPhoto, .teamPhoto, .tilePhoto, .mapWrap, .prpCard, .faqItem, .faqGrid > div';
const BARS = '.weekStripBar';
const TEXTS = [
  '.aboutText > *', '.sectionHead > *', '.partner .wrap > *', '.teamWindows li > :not(.teamPhoto)', '.tileText',
  '.faq .wrap > h2', '.contactText > :not(.weekStrip)', '.booking > div', '.rowText', '.rowDetails', '.indexGroupTitle',
  '.prpSectionHeader', '.prpFilterBar', '.prose > section', '.block > h2', '.linkList > li', '.doctorLinks > li', '.groupTeamHead', '.groupTeamList > li',
  '.blogAll > h2', '.news li', '.toc', '.articleNote', '.teamList li > div:not(.teamPhoto)', '.pager a', '.footerGrid > *',
].join(', ');
const BLOCKS = [PHOTOS, BARS, TEXTS].join(', ');

const EASE = 'cubic-bezier(.2, .8, .2, 1)';
/* The open window is larger than the block, so shadows and focus rings are not cut off */
const OPEN = 'inset(-30px)';

function open(el, i) {
  if (el.matches(BARS)) {
    const day = [...el.closest('.weekStrip').children].indexOf(el.parentElement);
    el.animate([{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 800, delay: day * 90, easing: EASE, fill: 'backwards' });
  } else if (el.matches(PHOTOS)) {
    el.animate([{ clipPath: 'inset(100% -30px -30px)' }, { clipPath: OPEN }], { duration: 1150, delay: Math.min(i, 5) * 90, easing: EASE, fill: 'backwards' });
  } else {
    el.animate(
      [{ clipPath: 'inset(-30px -30px 100%)', transform: 'translateY(46px)' }, { clipPath: OPEN, transform: 'none' }],
      { duration: 950, delay: Math.min(i, 5) * 70, easing: EASE, fill: 'backwards' },
    );
  }
}

export default function ScrollMotion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const waiting = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target);
        delete target.dataset.waiting;
        open(target, i);
        waiting.delete(target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll(BLOCKS).forEach((el) => {
      const box = el.getBoundingClientRect();
      // Not what is already on the screen, not what is hidden, not a block inside another one
      if (box.top < window.innerHeight || !box.width || el.parentElement.closest('[data-waiting]')) return;
      waiting.add(el);
      el.dataset.waiting = '';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((el) => delete el.dataset.waiting);
    };
  }, [path]);

  return null;
}
