import type { Movie } from '../types/movie';

const textFields = ['title', 'original_title', 'overview', 'release_date', 'original_language'] as const;
const numberFields = ['vote_average', 'vote_count', 'popularity'] as const;

function isMovie(value: unknown): value is Movie {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const movie = value as Record<string, unknown>;
  return (
    typeof movie.id === 'number' && Number.isSafeInteger(movie.id) && movie.id > 0 &&
    textFields.every((key) => typeof movie[key] === 'string') &&
    numberFields.every((key) => typeof movie[key] === 'number' && Number.isFinite(movie[key])) &&
    ['poster_path', 'backdrop_path'].every((key) => movie[key] === null || typeof movie[key] === 'string') &&
    typeof movie.adult === 'boolean' && typeof movie.video === 'boolean' &&
    (movie.genre_ids === undefined || (Array.isArray(movie.genre_ids) &&
      movie.genre_ids.every((id) => typeof id === 'number' && Number.isSafeInteger(id) && id >= 0)))
  );
}

// A damaged entry must not prevent the rest of the watchlist from opening.
// Preserve the first saved copy and its position when older data has duplicates.
export function decodeSavedMovies(raw: string | null): Movie[] {
  if (!raw) return [];
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  const seen = new Set<number>();
  return data.filter((value): value is Movie => {
    if (!isMovie(value) || seen.has(value.id)) return false;
    seen.add(value.id);
    return true;
  });
}
