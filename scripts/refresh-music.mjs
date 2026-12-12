/**
 * Downloads each song's cover art through Spotify's oEmbed endpoint, which is
 * public - the Web API would need an authorised app, this needs nothing.
 * Covers are committed so the site never depends on Spotify for its images.
 * Titles and artists are left as written in music.json.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const FILE = new URL("../src/data/music.json", import.meta.url);
const OUT = new URL("../public/music/", import.meta.url);

const data = JSON.parse(await readFile(FILE, "utf8"));

const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
};

for (const song of data.songs) {
  try {
    const meta = await (
      await get(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${song.id}`)
    ).json();
    // oEmbed hands out the 300px image; the same id with this prefix is 640px.
    const large = meta.thumbnail_url.replace("ab67616d00001e02", "ab67616d0000b273");
    const img = await get(large).catch(() => get(meta.thumbnail_url));
    const slug = song.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    await sharp(Buffer.from(await img.arrayBuffer()))
      .resize(600, 600, { fit: "cover" })
      .webp({ quality: 84 })
      .toFile(fileURLToPath(new URL(`song-${slug}.webp`, OUT)));
    song.cover = `/music/song-${slug}.webp`;
    console.log(`  ✓ ${song.title} — ${song.artist}`);
  } catch (error) {
    console.warn(`  ✗ ${song.title} (${song.id}) -> ${error.message}`);
  }
}

await writeFile(FILE, JSON.stringify(data, null, 2) + "\n");
console.log(`\n${data.songs.filter((s) => s.cover).length}/${data.songs.length} songs have a cover`);
