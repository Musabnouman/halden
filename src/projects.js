import { PHOTOS } from './photos.js';

// Invented projects. Each text describes what its photograph actually shows.
export const PROJECTS = [
  { id: 'coast-house', name: 'Coast House', place: 'Skagen', year: 2025, type: 'House', photo: PHOTOS.coast, area: '214 m²',
    text: 'Concrete volumes stacked against the west wind, each opening to a different view of the water. The lower rooms sit half a metre into the sand to stay warm in winter.' },
  { id: 'kaj-archive', name: 'Kaj Archive', place: 'Esbjerg', year: 2024, type: 'Public', photo: PHOTOS.archive, area: '3,400 m²',
    text: 'The town archive on the harbour. Long ribbon windows sit at desk height, so readers can look out at the water while the documents stay out of direct sun.' },
  { id: 'hill-house', name: 'Hill House', place: 'Bergen', year: 2023, type: 'House', photo: PHOTOS.hill, area: '260 m²',
    text: 'An upper floor that reaches eleven metres past its base, so the living room hangs over the slope and the hillside keeps its rain path.' },
  { id: 'strand-housing', name: 'Strand Housing', place: 'Aarhus', year: 2022, type: 'Housing', photo: PHOTOS.housing, area: '42 homes',
    text: 'Forty-two homes behind stepped concrete balconies, angled so every family gets an hour of direct sun at midwinter.' },
  { id: 'lys-gallery', name: 'Lys Gallery', place: 'Copenhagen', year: 2021, type: 'Interior', photo: PHOTOS.gallery, area: '380 m²',
    text: 'A former print shop turned gallery. We kept the stained concrete and cut a light well through two floors, so the stair is lit from above all day.' },
];
