# Farm Fight Formula Online

A browser card-battle prototype with solo play and two-player rooms. The interface is currently in Brazilian Portuguese.

## Run locally

Use Node.js 20 or later and npm.

```sh
git clone https://github.com/brqgit/fffonline.git
cd fffonline
npm ci
npm start
```

Open http://localhost:3000. To exercise multiplayer, open two browser sessions, host a room in one, and join it in the other. Run `npm test -- --runInBand` for the Jest suite. There is no frontend build step. Set `PORT` to override the default and `NODE_ENV=production` to disable development live reload.

## Architecture

| Path | Responsibility |
| --- | --- |
| `server.js` | Express entry point, static files, shop endpoint and Socket.IO room events. |
| `public/index.html`, `public/css/`, `public/js/` | Browser entry point, styling, game state, input and rendering. |
| `js/` | Additional game modules, including modules exercised by Jest. Follow the imports and script tags before changing similarly named files. |
| `scripts/` | Local development tooling, including the live-reload implementation. |
| `tests/` | Server, card, shop and story-mode tests. |

The server relays multiplayer messages and keeps rooms and shop state in process memory. This is a prototype. A restart clears that state. See the [rendering architecture](docs/visual-architecture.md) for more on the visual layers.

Use `window.cardNode` from `public/js/game.js` for card previews in the shop, encyclopedia and rewards. Pass cards from the normalized card pool and adjust the surrounding layout in CSS. If art works in the encyclopedia but falls back in the shop, check that the shop uses the shared renderer.

See [Contributing](CONTRIBUTING.md), [Security](SECURITY.md), and [Rights and provenance](docs/rights-and-provenance.md).
