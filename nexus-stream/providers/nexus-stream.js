/*
 * NEXUS STREAM for Nuvio
 * Openly licensed films only. No site scraping, DRM circumvention, or access-control bypass.
 * Provider API: getStreams(tmdbId, mediaType, season, episode)
 */

var OPEN_FILMS = {
  "10378": {
    title: "Big Buck Bunny (2008)",
    quality: "720p",
    url: "https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4",
    license: "CC BY 3.0"
  },
  "45745": {
    title: "Sintel (2010)",
    quality: "SD / 512 kbps",
    url: "https://archive.org/download/Sintel/sintel-2048-stereo_512kb.mp4",
    license: "CC BY 3.0"
  },
  "9761": {
    title: "Elephants Dream (2006)",
    quality: "SD / 512 kbps",
    url: "https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4",
    license: "CC BY 2.5"
  },
  "133701": {
    title: "Tears of Steel (2012)",
    quality: "1080p",
    url: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Tears_of_Steel_1080p.webm",
    license: "CC BY 3.0"
  }
};

function getStreams(tmdbId, mediaType, season, episode) {
  if (mediaType !== "movie") return Promise.resolve([]);

  var film = OPEN_FILMS[String(tmdbId || "").trim()];
  if (!film) return Promise.resolve([]);

  return Promise.resolve([{
    name: "NEXUS STREAM",
    title: film.title + " · " + film.quality + " · " + film.license,
    url: film.url,
    quality: film.quality
  }]);
}

module.exports = { getStreams: getStreams };
