import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import SplitText from '../components/reactbits/SplitText.jsx';
import Photo from '../components/Photo.jsx';
import { PHOTOS } from '../photos.js';

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // The photo opens from a narrow slit to full width, like a shutter.
        gsap.fromTo('.hero__frame', { clipPath: 'inset(0% 42% 0% 42%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut', delay: 0.3 });
        gsap.fromTo('.hero__frame img', { scale: 1.3 }, { scale: 1, duration: 2.4, ease: 'expo.out', delay: 0.3 });
        gsap.from('.hero__meta > *', { opacity: 0, y: 16, stagger: 0.08, duration: 1, ease: 'expo.out', delay: 1.2 });
        gsap.to('.hero__frame img', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: '.hero__frame', start: 'top top', end: 'bottom top', scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="top" className="hero" ref={root}>
      <SplitText tag="h1" text="Halden" className="hero__title" splitType="chars" delay={70} duration={1.3} trigger="load" mask textAlign="left" />
      <div className="hero__meta">
        <p>Architects, Copenhagen</p>
        <p>Houses, housing and rooms for public life on the North Sea coast.</p>
        <p>Founded 2011</p>
      </div>
      <figure className="hero__frame">
        <Photo photo={PHOTOS.hero} priority sizes="100vw" />
      </figure>
    </section>
  );
}
