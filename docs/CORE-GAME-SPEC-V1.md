# Core Game Spec v1  
**Game:** Blobbi Bloom  
**Status:** Draft (Stable for Implementation)  
**Target:** Browser-first games (SPA / PWA) + Nostr  
**Scope:** Core reusable game events

---

## 1. Goals

This document defines a **minimal, scalable, and reusable set of Nostr event kinds**
for browser-based games.

Design goals:
- Offline-first gameplay
- Deterministic logic (seed-based)
- Player-owned progress and results
- Minimal required tags
- Reusable across multiple game genres

---

## 2. General Conventions

### 2.1 Versioning

All events MUST include:

[“ver”, “1”]

---

### 2.2 `d` Tag (Addressable Identifier)

Addressable events MUST use a stable `d` tag.

Recommended format:

::

Examples:
- `blobbibloom:manifest`
- `blobbibloom:levels:pack-1`
- `blobbibloom:daily:2025-12-28`
- `blobbibloom:progress`
- `blobbibloom:theme:neon`

---

### 2.3 `game` Tag

[“game”, “”]

The `game` tag is **recommended** even when the `gameId` appears inside `d`,
because it enables:
- easy filtering
- indexing
- interoperability across clients

---

### 2.4 Tags vs Content

**Use tags for:**
- filtering & indexing
- references (`p`, `a`, `e`)
- short scalar values
- URLs

**Use content (JSON) for:**
- structured data
- arrays and objects
- large payloads
- versioned schemas

---

## 3. Event Kinds Overview

| Kind  | Name              | Replaceable | Purpose |
|------:|------------------|-------------|---------|
| 30761 | Game Manifest     | Yes         | Game identity & metadata |
| 30763 | Level Pack        | Yes         | Campaign / content definition |
| 30764 | Daily Spec        | Yes         | Daily challenge definition |
| 30765 | Player Progress   | Yes         | Save game (state) |
| 30762 | Score / Result    | Yes         | Best result per identity |
| 30766 | Theme / Icon Pack | Yes         | Visual customization |

---

## 4. Kind Definitions

---

## 4.1 Kind 30761 — Game Manifest

**Purpose:**  
Defines what the game is.

**Replaceable:** Yes (NIP-33)

### Required Tags

[“d”, “blobbibloom:manifest”]
[“ver”, “1”]
[“game”, “blobbibloom”]

### Content (JSON)
```json
{
  "schema": "game-manifest:v1",
  "name": "Blobbi Bloom",
  "description": "A relaxing browser-first match-3 game set in the Blobbi universe",
  "version": "1.0.0",
  "modes": ["campaign", "daily"],
  "website": "https://blobbibloom.app"
}


⸻

4.2 Kind 30763 — Level Pack (Campaign)

Purpose:
Defines playable campaign content.

Replaceable: Yes

Required Tags

["d", "blobbibloom:levels:<packId>"]
["ver", "1"]
["game", "blobbibloom"]

Content (JSON)

{
  "schema": "level-pack:v1",
  "packId": "pack-1",
  "levels": [
    {
      "id": "1",
      "seed": "lvl-1-seed",
      "moves": 20,
      "board": {
        "width": 9,
        "height": 9,
        "mask": "111111111/111111111/111101111/111101111/111111111/111111111/111111111/111111111/111111111",
        "spawn": ["red", "blue", "green", "yellow", "purple"]
      },
      "goal": {
        "type": "collect",
        "color": "red",
        "count": 10
      }
    }
  ]
}


⸻

4.3 Kind 30764 — Daily Spec

Purpose:
Defines a single daily challenge shared by all players.

Replaceable: Yes

Required Tags

["d", "blobbibloom:daily:YYYY-MM-DD"]
["ver", "1"]
["game", "blobbibloom"]

Content (JSON)

{
  "schema": "daily-spec:v1",
  "date": "2025-12-28",
  "seed": "daily-2025-12-28",
  "moves": 18,
  "board": {
    "width": 9,
    "height": 9,
    "mask": "111111111/111111111/111111111/111111111/111111111/111111111/111111111/111111111/111111111",
    "spawn": ["red", "blue", "green", "yellow", "purple"]
  }
}


⸻

4.4 Kind 30765 — Player Progress

Purpose:
Stores the player’s save state.

Replaceable: Yes

Required Tags

["d", "blobbibloom:progress"]
["ver", "1"]
["game", "blobbibloom"]

Recommended Tags

["a", "30763:<devPubkey>:blobbibloom:levels:<packId>"]

Content (JSON)

{
  "schema": "player-progress:v1",
  "unlockedLevel": 12,
  "stars": {
    "1": 3,
    "2": 2,
    "12": 1
  },
  "boosters": {
    "bomb": 4,
    "shuffle": 1
  },
  "coins": 1200,
  "selectedTheme": "blobbibloom:theme:default"
}


⸻

4.5 Kind 30762 — Score / Result

Purpose:
Represents the best result for a given score identity.

Replaceable: Yes

Required Tags

["d", "<score-identity>"]
["game", "blobbibloom"]
["score", "<number>"]
["p", "<playerPubkey>"]

Recommended d Formats
	•	Campaign (per level):

blobbibloom:score:<playerPubkey>:level:<levelId>


	•	Daily:

blobbibloom:score:<playerPubkey>:daily:YYYY-MM-DD



Content

"" (empty or human-readable text)


⸻

4.6 Kind 30766 — Theme / Icon Pack

Purpose:
Defines visual customization.

Replaceable: Yes

Required Tags

["d", "blobbibloom:theme:<slug>"]
["ver", "1"]
["game", "blobbibloom"]

Icon Tags

Repeated per icon:

["icon", "<key>", "<url>"]

Content (JSON)

{
  "schema": "theme-pack:v1",
  "name": "Neon Theme",
  "palette": {
    "background": "#0b1020",
    "accent": "#7c3aed"
  },
  "ui": {
    "tileGlow": true
  }
}


⸻

5. Design Principles Recap
	•	Deterministic, seed-based gameplay
	•	State lives in progress, not in score events
	•	Score events represent best-known results
	•	Content packs define gameplay, not clients
	•	Themes are optional and isolated

⸻

6. Future Extensions (Out of Scope v1)
	•	Replay / Proof events
	•	Verified scores
	•	Multiplayer sessions
	•	Asset hosting via Blossom / NIP-96

⸻

7. Status

This specification is stable for implementation.

Breaking changes require:
	•	bumping ver
	•	documenting migration steps

---

Se quiser, no próximo passo eu posso:
- gerar **TypeScript + Zod** a partir desse spec
- criar o **prompt mestre** para outra AI implementar o Blobbi Bloom
- ou já preparar a **engine match-3 determinística** baseada nesse spec