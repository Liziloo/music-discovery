# Architecture

## High-level structure

The system is a single Dockerized Node.js service composed of:

- Scheduler (episodic execution)
- Discovery runner (one profile at a time)
- Local persistent state
- Minimal HTTP control surface

## Directory layout

```
src/
├── index.js
├── scheduler.js
├── runner.js
├── http.js
├── config/
│ └── loadConfig.js
├── state/
│ ├── loadState.js
│ ├── saveState.js
│ └── stateOps.js
├── profiles/
│ └── profileUtils.js
├── discovery/
│ ├── selectSeeds.js
│ ├── harvest.js
│ ├── filterCandidates.js
│ └── promotionCheck.js
├── adapters/
│ ├── spotify.js
│ └── lastfm.js
└── util/
```


## Profiles

Profiles differ only by:
- accepted playlist ID
- evaluation playlist ID
- enabled flag

All other behavior is global.

## HTTP API

- `GET /status`
- `POST /profiles/:name/enable`
- `POST /profiles/:name/disable`
- `POST /profiles/:name/run-once` (optional)

## State

State is stored locally and tracks:
- last run time per profile
- harvested tracks
- promotions
- aggregate statistics

Rejections are not stored.
