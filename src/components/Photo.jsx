import { photoSrc, photoSrcSet } from '../photos.js';

/** A responsive photograph. Only the hero is loaded eagerly with high priority. */
export default function Photo({ photo, sizes = '100vw', priority = false, className = '' }) {
  return (
    <img
      className={className}
      src={photoSrc(photo.id, 1200)}
      srcSet={photoSrcSet(photo.id)}
      sizes={sizes}
      alt={photo.alt}
      width="1600"
      height="1067"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
