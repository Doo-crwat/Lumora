# NEXUS STREAM for Nuvio

NEXUS STREAM is a small Nuvio provider for directly hosted, openly licensed films. The main LUMORA branch is not changed; this project lives on the separate nexus-stream branch.

## Install in Nuvio

Add this repository URL under Settings > Plugins:

https://raw.githubusercontent.com/Doo-crwat/Lumora/refs/heads/nexus-stream

If your app asks for a manifest file rather than a repository root, use:

https://raw.githubusercontent.com/Doo-crwat/Lumora/nexus-stream/manifest.json

## Current catalogue

- Big Buck Bunny (2008), TMDB 10378, 720p MP4
- Sintel (2010), TMDB 45745, low-bitrate MP4
- Elephants Dream (2006), TMDB 9761, low-bitrate MP4
- Tears of Steel (2012), TMDB 133701, 1080p WebM

The provider exports getStreams(tmdbId, mediaType, season, episode) and returns standard Nuvio stream objects. It supports movies only. Unknown IDs and TV requests return an empty list.

## Source licensing

See NEXUS-STREAM-SOURCES.md for source URLs, attribution, and the Creative Commons license attached to each film.

## Compatibility note

This branch uses the community Nuvio provider-plugin format with a scrapers manifest. Nuvio's newer official Addon protocol is a different integration format. Use this branch only if your installed app's Plugins screen accepts provider repositories in this format.

## Tests

Run:

node tests/test-nexus-provider.js

## Scope

Only directly hosted openly licensed media is included. This provider does not scrape unauthorized streaming sites, extract protected player URLs, bypass DRM, or circumvent authentication or access controls.
