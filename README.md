# Todo App for React Native (Expo)

This Expo Router app is the mobile counterpart to `todo-react` and uses the
same `json-server` API and `server/db.json`.

## Run the API

In one terminal, from the repository root:

```bash
cd server
npm start
```

## Run the app

In another terminal:

```bash
cd rn-todo-list
npm start
```

Press `a` for Android, `i` for the iOS simulator (macOS only), or `w` for web.
For a physical device, use Expo Go on the same Wi-Fi network as the computer
running `json-server`. Make sure the computer firewall permits incoming
connections to port 3000.

The app uses `localhost` on web, the Metro host address on native devices, and
`10.0.2.2` as the Android emulator fallback. The iOS app configuration permits
local-network HTTP for this development API; do not expose `json-server` to
untrusted networks or use it as a production backend.
