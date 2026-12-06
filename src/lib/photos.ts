// Free photos from Pexels (free for commercial use, no attribution required).
// px(id) builds a resized CDN URL for a Pexels photo id.
export const px = (id: number | string, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const HERO_PHOTO = 6312353;

export const CATEGORY_PHOTOS: Record<string, number> = {
  bedroom: 5490384,
  'living-room': 4915583,
  kitchen: 4906250,
  apartment: 6447393,
  bathroom: 6890407,
  seasonal: 3314866,
};

/** Resolve a cover value: full URL, local path, or a bare Pexels id. */
export function coverSrc(value: string | null | undefined, w = 1200): string | null {
  if (!value) return null;
  if (/^\d+$/.test(value)) return px(value, w);
  if (value.includes('images.pexels.com')) return value.replace(/w=\d+/, `w=${w}`);
  return value;
}
