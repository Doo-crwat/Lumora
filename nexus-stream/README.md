# NEXUS STREAM for Nuvio

A Nuvio provider that returns direct playable files for selected openly licensed films.

## Current catalogue

- Big Buck Bunny (2008), 720p
- Sintel (2010), 512 kbps MP4
- Elephants Dream (2006), 512 kbps MP4
- Tears of Steel (2012), 1080p WebM

See SOURCES.md for source URLs, attribution, and license details.

## Nuvio compatibility

This repository follows the community Nuvio provider format:

- manifest.json contains a scrapers registry.
- providers/nexus-stream.js exports getStreams(tmdbId, mediaType, season, episode).
- The provider returns stream objects with name, title, url, and quality.

The provider currently supports movies only. TV/episode requests and unknown TMDB IDs safely return an empty list.

## Install

Add the raw repository-folder URL in Nuvio Settings > Plugins. The hosted raw manifest URL is the manifest.json file inside this folder. The provider file is resolved relative to this folder.

## Scope and safeguards

NEXUS STREAM only returns directly hosted openly licensed sources. It does not scrape unauthorised streaming websites, extract protected player URLs, bypass DRM, or circumvent authentication and access controls.
