import { PHOTOS } from './photos.js';

export const PROJECTS = [
  { id: 'coast-house', name: 'Coast House', place: 'Skagen', year: 2025, type: 'House', photo: PHOTOS.coast, area: '214 m²', featured: true,
    text: 'Three concrete volumes stacked against the west wind, each opening to a different view of the water. The lower rooms sit half a metre into the dune to stay warm in winter.' },
  { id: 'dune-pavilion', name: 'Dune Pavilion', place: 'Hvide Sande', year: 2024, type: 'Public', photo: PHOTOS.dune, area: '96 m²', featured: false,
    text: 'A shelter for the lifeguards and a room for the town, lifted clear of the sand on a single wall.' },
  { id: 'hill-house', name: 'Hill House', place: 'Bergen', year: 2023, type: 'House', photo: PHOTOS.hill, area: '260 m²', featured: true,
    text: 'An upper floor that reaches eleven metres past its base, so the living room hangs over the birch trees and the slope keeps its rain path.' },
  { id: 'timber-housing', name: 'Tømrer Housing', place: 'Aarhus', year: 2022, type: 'Housing', photo: PHOTOS.housing, area: '42 homes', featured: true,
    text: 'Forty-two homes with deep timber balconies, stepped so every family gets an hour of direct sun at midwinter.' },
  { id: 'lys-gallery', name: 'Lys Gallery', place: 'Copenhagen', year: 2021, type: 'Interior', photo: PHOTOS.gallery, area: '380 m²', featured: false,
    text: 'A former print shop turned gallery, lit only from above by four long skylights.' },
];
