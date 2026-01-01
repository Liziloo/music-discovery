# Music Discovery

Music Discovery is a background service that periodically discovers new music for curated Spotify playlists using conservative, human-centered rules.

The service expands discovery only from music already accepted into trusted playlists and places candidates into evaluation playlists for manual review.

## What this service does

- Selects seed tracks from accepted playlists
- Uses Last.fm track similarity to find related music
- Appends candidates to evaluation playlists
- Tracks which discovered tracks are eventually promoted

## What this service does not do

- It does not control playback
- It does not infer mood or emotion
- It does not learn from skips or rejections
- It does not rank or score tracks
- It does not blend profiles or contexts

## Operation

- Runs autonomously on a schedule
- Respects strict evaluation pool caps
- Can be enabled or disabled per profile
- Exposes a minimal HTTP API for status and control

## Requirements

- Spotify account with playlist access
- Last.fm API key
- Docker-compatible environment

This project is intentionally conservative and slow-moving by design.
