// Photographs from Unsplash (Unsplash License), served by Unsplash's image CDN.
const BASE = 'https://images.unsplash.com/';

export const PHOTOS = {
  hero: { id: 'photo-1679233558941-f4b0b5145858', alt: 'A concrete building with sharp angled walls against a clear sky' },
  coast: { id: 'photo-1539250219565-cdd48b12b050', alt: 'A two-storey concrete house of stacked boxes by the sea' },
  dune: { id: 'photo-1582935339555-bc9263658e11', alt: 'A grey concrete house cantilevered over a beach' },
  hill: { id: 'photo-1682681857663-7a5cf876ad1a', alt: 'A modern house with a long cantilevered upper floor among trees' },
  housing: { id: 'photo-1793145897403-001f9286a217', alt: 'An apartment building with tiered timber balconies under a clear sky' },
  gallery: { id: 'photo-1563949708631-963ad2447fa8', alt: 'A pale concrete hallway lit from a skylight above' },
  room: { id: 'photo-1724582586413-6b69e1c94a17', alt: 'A quiet bedroom with timber floors and a low bed' },
  door: { id: 'photo-1693387593120-bd37acc8cf57', alt: 'Tall double doors open onto a bright living room' },
};

export const photoSrc = (id, width, quality = 75) => `${BASE}${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

export const photoSrcSet = (id, widths = [480, 800, 1200, 1600, 2200]) =>
  widths.map((w) => `${photoSrc(id, w)} ${w}w`).join(', ');
