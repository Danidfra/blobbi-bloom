# Game Kinds Spec — 30761–30766  
**Game:** Blobbi Bloom  
**Version:** v1  
**Target:** Browser-first games (SPA / PWA) using Nostr  
**Status:** Stable Draft

---

## Global Conventions

### Required in ALL events

["ver", "1"]

### Recommended in ALL events

["game", "<gameId>"]

### `d` Tag Convention

<gameId>:<type>:<id>

Examples:
- `blobbibloom:manifest`
- `blobbibloom:levels:pack-1`
- `blobbibloom:daily:2025-12-28`
- `blobbibloom:progress`
- `blobbibloom:theme:neon`
- `blobbibloom:score:<playerPubkey>:level:12`

---

# Kind 30761 — Game Manifest

### Purpose
Defines the identity and metadata of a game.

### Replaceable
Yes (NIP-33)

### Required Tags

["d", "<gameId>:manifest"]
["ver", "1"]
["game", "<gameId>"]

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

Example Event

{
  "kind": 30761,
  "pubkey": "DEVELOPER_PUBKEY",
  "created_at": 1766970699,
  "content": "{\"schema\":\"game-manifest:v1\",\"name\":\"Blobbi Bloom\",\"description\":\"A relaxing browser-first match-3 game set in the Blobbi universe\",\"version\":\"1.0.0\",\"modes\":[\"campaign\",\"daily\"],\"website\":\"https://blobbibloom.app\"}",
  "tags": [
    ["d", "blobbibloom:manifest"],
    ["game", "blobbibloom"],
    ["ver", "1"]
  ]
}

Notes

- Used for discovery, listing, and versioning
- No gameplay logic should live here


⸻

Kind 30763 — Level Pack (Campaign Content)

Purpose

Defines playable campaign levels.

Replaceable

Yes

Required Tags

["d", "<gameId>:levels:<packId>"]
["ver", "1"]
["game", "<gameId>"]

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

Example Event

{
  "kind": 30763,
  "pubkey": "DEVELOPER_PUBKEY",
  "created_at": 1766970699,
  "content": "{\"schema\":\"level-pack:v1\",\"packId\":\"pack-1\",\"levels\":[{\"id\":\"1\",\"seed\":\"lvl-1-seed\",\"moves\":20,\"board\":{\"width\":9,\"height\":9,\"mask\":\"111111111/111111111/111101111/111101111/111111111/111111111/111111111/111111111/111111111\",\"spawn\":[\"red\",\"blue\",\"green\",\"yellow\",\"purple\"]},\"goal\":{\"type\":\"collect\",\"color\":\"red\",\"count\":10}}]}",
  "tags": [
    ["d", "blobbibloom:levels:pack-1"],
    ["game", "blobbibloom"],
    ["ver", "1"]
  ]
}

Notes

- Board logic belongs here
- Clients must treat this as authoritative campaign data


⸻

Kind 30764 — Daily Spec

Purpose

Defines the daily challenge shared by all players.

Replaceable

Yes (one per day)

Required Tags

["d", "<gameId>:daily:YYYY-MM-DD"]
["ver", "1"]
["game", "<gameId>"]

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

Example Event

{
  "kind": 30764,
  "pubkey": "DEVELOPER_PUBKEY",
  "created_at": 1766970699,
  "content": "{\"schema\":\"daily-spec:v1\",\"date\":\"2025-12-28\",\"seed\":\"daily-2025-12-28\",\"moves\":18,\"board\":{\"width\":9,\"height\":9,\"mask\":\"111111111/111111111/111111111/111111111/111111111/111111111/111111111/111111111/111111111\",\"spawn\":[\"red\",\"blue\",\"green\",\"yellow\",\"purple\"]}}",
  "tags": [
    ["d", "blobbibloom:daily:2025-12-28"],
    ["game", "blobbibloom"],
    ["ver", "1"]
  ]
}

Notes

- Deterministic via seed
- Enables fair daily leaderboards


⸻

Kind 30765 — Player Progress

Purpose

Stores the player’s save state.

Replaceable

Yes (per player)

Required Tags

["d", "<gameId>:progress"]
["ver", "1"]
["game", "<gameId>"]

Recommended Tags

["a", "30763:<devPubkey>:<gameId>:levels:<packId>"]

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
  "selectedTheme": "<gameId>:theme:default"
}

Example Event

{
  "kind": 30765,
  "pubkey": "PLAYER_PUBKEY",
  "created_at": 1766970699,
  "content": "{\"schema\":\"player-progress:v1\",\"unlockedLevel\":12,\"stars\":{\"1\":3,\"2\":2,\"12\":1},\"boosters\":{\"bomb\":4,\"shuffle\":1},\"coins\":1200,\"selectedTheme\":\"blobbibloom:theme:default\"}",
  "tags": [
    ["d", "blobbibloom:progress"],
    ["game", "blobbibloom"],
    ["ver", "1"],
    ["a", "30763:DEVELOPER_PUBKEY:blobbibloom:levels:pack-1"]
  ]
}

Notes

- Represents current state, not history
- Should be synced only when meaningful changes occur


⸻

Kind 30762 — Score / Result

Purpose

Represents the best known result for a given score identity.

Replaceable

Yes

Required Tags

["d", "<score-identity>"]
["game", "<gameId>"]
["score", "<number>"]
["p", "<playerPubkey>"]

Recommended d Formats

Campaign:

<gameId>:score:<playerPubkey>:level:<levelId>

Daily:

<gameId>:score:<playerPubkey>:daily:YYYY-MM-DD

Content

"" (empty or short human-readable text)

Example Event — Campaign

{
  "kind": 30762,
  "pubkey": "PLAYER_PUBKEY",
  "created_at": 1766970699,
  "content": "",
  "tags": [
    ["d", "blobbibloom:score:PLAYER_PUBKEY:level:12"],
    ["game", "blobbibloom"],
    ["score", "15000"],
    ["p", "PLAYER_PUBKEY"],
    ["ver", "1"]
  ]
}

Example Event — Daily

{
  "kind": 30762,
  "pubkey": "PLAYER_PUBKEY",
  "created_at": 1766970699,
  "content": "",
  "tags": [
    ["d", "blobbibloom:score:PLAYER_PUBKEY:daily:2025-12-28"],
    ["game", "blobbibloom"],
    ["score", "8200"],
    ["p", "PLAYER_PUBKEY"],
    ["ver", "1"]
  ]
}

Notes

- Replaceable to avoid score spam
- Leaderboards read from this kind


⸻

Kind 30766 — Theme / Icon Pack

Purpose

Defines visual customization (icons, palette, UI flags).

Replaceable

Yes

Required Tags

["d", "<gameId>:theme:<slug>"]
["ver", "1"]
["game", "<gameId>"]

Icon Tags

Repeat per icon:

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

Example Event

{
  "kind": 30766,
  "pubkey": "PLAYER_PUBKEY",
  "created_at": 1766970699,
  "content": "{\"schema\":\"theme-pack:v1\",\"name\":\"Neon Theme\",\"palette\":{\"background\":\"#0b1020\",\"accent\":\"#7c3aed\"},\"ui\":{\"tileGlow\":true}}",
  "tags": [
    ["d", "blobbibloom:theme:neon"],
    ["game", "blobbibloom"],
    ["ver", "1"],
    ["icon", "tile_red", "https://example.com/icons/tile_red.png"],
    ["icon", "tile_blue", "https://example.com/icons/tile_blue.png"],
    ["icon", "bomb", "https://example.com/icons/bomb.png"]
  ]
}

Notes

- Icons live in tags
- Content is for metadata and UI behavior
- Local-only themes do not require publishing


⸻

Final Notes

- All kinds are reusable across different games
- Game-specific logic lives in content.schema
- Clients should gracefully ignore unknown fields

---