# Unison

Watch YouTube together with friends: create a room, share the link, and the video stays in sync for everyone.

## Features

- Rooms joined by link, no sign-up needed
- Synchronized play, pause, seek and video change
- Room chat
- Participant list
- Optional “only the host controls the player” mode

## Tech stack

- **Client:** React, TypeScript, Vite, React Router, Socket.IO client, YouTube IFrame API
- **Server:** Node.js, Express, Socket.IO, TypeScript

## Getting started

Requires a recent Node.js LTS version.

```bash
git clone https://github.com/mmmarcee/Unison.git
cd Unison
```

Start the server:

```bash
cd server
npm install
npm run dev
```

Start the client in a second terminal, from the project root:

```bash
npm install
npm run dev
```

Open http://localhost:5174. The server runs on http://localhost:3001.

## Project structure

```
src/            React client
server/src/     Socket.IO server
  types.ts      event types shared by client and server
```

## Limitations

- YouTube links only
- Rooms are stored in memory and disappear when the server restarts
- Chat history is not saved

## Roadmap

- [ ] Deploy
- [ ] Direct video links (mp4, m3u8)
- [ ] Accounts
