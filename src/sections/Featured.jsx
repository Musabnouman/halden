import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import Photo from '../components/Photo.jsx';
import { PROJECTS } from '../projects.js';

export default function Featured() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.work').forEach((work) => {
          const frame = work.querySelector('.work__frame');
          gsap.fromTo(frame, { clipPath: 'inset(12% 12% 12% 12%)' }, {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top 85%', end: 'top 25%', scrub: true },
          });
          gsap.fromTo(frame.querySelector('img'), { scale: 1.2 }, {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="featured" ref={root} aria-label="Featured projects">
      {PROJECTS.filter((p) => p.featured).map((p) => (
        <article key={p.id} id={p.id} className="work" aria-labelledby={`${p.id}-title`}>
          <figure className="work__frame">
            <Photo photo={p.photo} sizes="100vw" />
          </figure>
          <div className="work__text">
            <h3 id={`${p.id}-title`}>{p.name}</h3>
            <p>{p.text}</p>
            <dl className="work__specs">
              <div><dt>Place</dt><dd>{p.place}</dd></div>
              <div><dt>Year</dt><dd>{p.year}</dd></div>
              <div><dt>Size</dt><dd>{p.area}</dd></div>
              <div><dt>Type</dt><dd>{p.type}</dd></div>
            </dl>
          </div>
        </article>
      ))}
    </section>
  );
}
