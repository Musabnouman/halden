import ScrollReveal from '../components/reactbits/ScrollReveal.jsx';
import Photo from '../components/Photo.jsx';
import { PHOTOS } from '../photos.js';

const FACTS = [
  ['9', 'architects and one model maker'],
  ['23', 'buildings finished since 2011'],
  ['1', 'rule: every room gets daylight from two sides'],
];

export default function Studio() {
  return (
    <section id="studio" className="studio" aria-labelledby="studio-title">
      <p className="label" id="studio-title">
        Studio
      </p>
      <ScrollReveal baseOpacity={0.12} enableBlur={false} baseRotation={0} containerClassName="studio__statement" textClassName="studio__statement-text">
        We draw buildings for weather, for families who stay thirty years, and for towns that will outlive us. Most of our work is within two hours of the studio, so we can stand on every site in every season.
      </ScrollReveal>
      <div className="studio__grid">
        <figure className="studio__photo">
          <Photo photo={PHOTOS.room} sizes="(min-width: 900px) 33vw, 92vw" />
        </figure>
        <figure className="studio__photo studio__photo--tall">
          <Photo photo={PHOTOS.door} sizes="(min-width: 900px) 33vw, 92vw" />
        </figure>
        <dl className="studio__facts">
          {FACTS.map(([n, label]) => (
            <div key={label}>
              <dt>{n}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
