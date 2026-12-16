import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { PROJECTS } from '../projects.js';
import { photoSrc } from '../photos.js';

/**
 * The project index: a plain list of links. On a mouse or trackpad, the photo of the row under
 * the pointer follows it; on keyboard focus, the photo appears beside the focused row. Touch
 * screens get a small photo in each row instead.
 */
export default function ProjectIndex() {
  const root = useRef(null);
  const follower = useRef(null);
  const [current, setCurrent] = useState(null);

  const { contextSafe } = useGSAP({ scope: root });

  const place = contextSafe((x, y, instant) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(follower.current, { x, y, duration: instant || reduce ? 0 : 0.7, ease: 'power3.out', overwrite: 'auto' });
  });

  const onMove = (event) => {
    const box = root.current.getBoundingClientRect();
    place(event.clientX - box.left, event.clientY - box.top);
  };

  const onFocus = (event, id) => {
    setCurrent(id);
    const box = root.current.getBoundingClientRect();
    const row = event.currentTarget.getBoundingClientRect();
    place(row.right - box.left - 280, row.top - box.top + row.height / 2, true);
  };

  return (
    <section id="index" className="index" aria-labelledby="index-title" ref={root} onPointerMove={onMove}>
      <div className="index__head">
        <h2 id="index-title">Selected work</h2>
        <p>{PROJECTS.length} projects, 2021 to 2025</p>
      </div>
      <ol className="index__list">
        {PROJECTS.map((p, i) => (
          <li key={p.id}>
            <a
              className={`row${current === p.id ? ' is-current' : ''}`}
              href={p.featured ? `#${p.id}` : '#contact'}
              onPointerEnter={() => setCurrent(p.id)}
              onPointerLeave={() => setCurrent(null)}
              onFocus={(e) => onFocus(e, p.id)}
              onBlur={() => setCurrent(null)}
            >
              <span className="row__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="row__name">{p.name}</span>
              <span className="row__place">{p.place}</span>
              <span className="row__type">{p.type}</span>
              <span className="row__year">{p.year}</span>
              <img className="row__thumb" src={photoSrc(p.photo.id, 240)} alt="" loading="lazy" width="120" height="80" />
            </a>
          </li>
        ))}
      </ol>
      <div className="follower" ref={follower} aria-hidden="true">
        {PROJECTS.map((p) => (
          <img key={p.id} className={current === p.id ? 'is-on' : ''} src={photoSrc(p.photo.id, 720)} alt="" loading="lazy" />
        ))}
      </div>
    </section>
  );
}
