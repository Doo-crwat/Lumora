# LUMORA

**A cinematic home for your media sources.**

LUMORA is an Android-first streaming aggregator shell. It separates catalogue metadata from playback providers and uses a modular source-adapter architecture.

## Current foundation

- Premium dark, champagne-accented interface
- Source registry model with enable/disable and health state
- Unified search result model and deduplication
- Playback routing contract: native direct stream, embedded website, or unsupported
- Provider boundaries for Stremio-compatible add-ons, AIOStreams-compatible services, Nuvio-compatible integrations, custom website adapters, and personal media servers

## Important playback boundary

A website is not automatically a playable stream. LUMORA can play authorized direct media URLs natively when the server provides a compatible format. Sites requiring their own JavaScript player, login/session, DRM, or protected playback may need an embedded WebView or may not be compatible. LUMORA does not bypass DRM, paywalls, authentication, or access controls.

## Development

This repository starts with the app foundation and provider contracts. The Android native player integration and provider-specific protocol adapters are subsequent implementation steps.

Planned stack:
- React Native + TypeScript
- Android Media3 / ExoPlayer native playback module
- TMDB for catalogue metadata (user-configured API key)
- Local source configuration first; optional backend later

## Setup

```bash
npm install
npx expo start
```

This initial commit is a UI and architecture foundation, not a finished streaming application.
