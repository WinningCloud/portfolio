import raw from "./music.json";

export type Song = {
  /** Spotify track id. */
  id: string;
  title: string;
  artist: string;
  cover: string;
};

/**
 * Everything lives in `music.json` and the array order IS the display order, so
 * reordering the site is just moving blocks in that file - no code changes.
 * To add a song, give it an id, title and artist there, then run
 * `npm run refresh-music` to download the cover. Songs without one are skipped
 * so a failed fetch never ships a gap.
 */
export const songs = (raw.songs as Song[]).filter((s) => s.cover);

/** The one song embedded on the home page. */
export const onRepeat = songs.find((s) => s.id === raw.onRepeat) ?? songs[0];
