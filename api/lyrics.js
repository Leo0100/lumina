export default async function handler(req, res) {
  const { artist="", title="", album="" } = req.query;
  try {
    const url = `https://lrclib.net/api/get?artist_name=${encodeURIComponent(artist)}&track_name=${encodeURIComponent(title)}&album_name=${encodeURIComponent(album)}`;
    const r = await fetch(url, { headers: { 'User-Agent': 'Lumina/1.0' } });
    if (!r.ok) return res.status(200).json({ syncedLyrics: null, plainLyrics: null });
    const data = await r.json();
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(200).json(data);
  } catch (e) {
    return res.status(200).json({ syncedLyrics: null, plainLyrics: null });
  }
}
