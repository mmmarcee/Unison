import { randomUUID } from "node:crypto"
import { createServer } from "node:http"
import express from "express"
import { Server } from "socket.io"
import type { ClientToServerEvents, RoomInfo, ServerToClientEvents, VideoState } from "./types.ts"

const PORT = Number(process.env.PORT) || 3001
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5174"

const app = express()
app.get("/health", (_req, res) => {
  res.json({ ok: true })
})

// Socket.IO и Express работают на одном HTTP-сервере
const httpServer = createServer(app)
const io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, {
  cors: { origin: CLIENT_URL },
})

type Room = {
  roomName: string
  videoLink: string
  hostOnly: boolean
  hostId: string
  hostKey: string // секрет, по которому создатель возвращает права
  users: Map<string, string> // socket.id -> ник
  playing: boolean
  time: number // секунда видео на момент updatedAt
  updatedAt: number
  timer?: NodeJS.Timeout
}

const rooms = new Map<string, Room>()
const EMPTY_ROOM_TTL = 10 * 60 * 1000

// данные из браузера проверяем: типы TS во время работы ничего не защищают
const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : ""

const userList = (room: Room): RoomInfo["users"] =>
  [...room.users].map(([id, username]) => ({ id, username, isHost: id === room.hostId }))

// если видео идёт, с последнего обновления прошло ещё сколько-то секунд
const videoState = (room: Room): VideoState => ({
  videoLink: room.videoLink,
  playing: room.playing,
  time: room.time + (room.playing ? (Date.now() - room.updatedAt) / 1000 : 0),
})

function deleteLater(roomId: string, room: Room) {
  clearTimeout(room.timer)
  room.timer = setTimeout(() => rooms.delete(roomId), EMPTY_ROOM_TTL)
}

function leave(roomId: string, socketId: string) {
  const room = rooms.get(roomId)
  if (!room || !room.users.delete(socketId)) return
  io.to(roomId).emit("room:users", userList(room))
  if (room.users.size === 0) deleteLater(roomId, room)
}

io.on("connection", (socket) => {
  console.log("connected:", socket.id)

  socket.on("room:create", (data, done) => {
    if (typeof done !== "function") return
    const roomName = clean(data?.roomName, 40)
    const videoLink = clean(data?.videoLink, 500)
    if (!clean(data?.username, 20) || !roomName || !/^https?:\/\//i.test(videoLink)) {
      return done({ ok: false, error: "Fill in all fields" })
    }
    const roomId = randomUUID().slice(0, 8)
    const room: Room = {
      roomName,
      videoLink,
      hostOnly: data.hostOnly === true,
      hostId: socket.id,
      hostKey: randomUUID(),
      users: new Map(),
      playing: false,
      time: 0,
      updatedAt: Date.now(),
    }
    rooms.set(roomId, room)
    deleteLater(roomId, room)
    done({ ok: true, roomId, hostKey: room.hostKey })
  })

  socket.on("room:join", (data, done) => {
    if (typeof done !== "function") return
    const roomId = clean(data?.roomId, 36)
    const username = clean(data?.username, 20)
    const room = rooms.get(roomId)
    if (!room) return done({ ok: false, error: "Room not found" })
    if (!username) return done({ ok: false, error: "Enter a nickname" })

    clearTimeout(room.timer)
    socket.join(roomId)
    if (data.hostKey === room.hostKey) room.hostId = socket.id
    room.users.set(socket.id, username)
    io.to(roomId).emit("room:users", userList(room))

    const { roomName, videoLink, hostOnly } = room
    done({ ok: true, room: { roomName, videoLink, hostOnly, users: userList(room) } })
  })

  socket.on("video:get", (roomId, done) => {
    if (typeof done !== "function") return
    const room = rooms.get(clean(roomId, 36))
    done(room ? videoState(room) : null)
  })

  socket.on("video:update", (data) => {
    const roomId = clean(data?.roomId, 36)
    const room = rooms.get(roomId)
    if (!room || !room.users.has(socket.id)) return
    // гостю в режиме "только хост" возвращаем состояние комнаты
    if (room.hostOnly && socket.id !== room.hostId) {
      socket.emit("video:state", videoState(room))
      return
    }
    const videoLink = clean(data.videoLink, 500)
    if (!/^https?:\/\//i.test(videoLink) || !Number.isFinite(data.time)) return
    room.videoLink = videoLink
    room.playing = data.playing === true
    room.time = Math.max(0, data.time)
    room.updatedAt = Date.now()
    socket.to(roomId).emit("video:state", videoState(room))
  })

  socket.on("chat:send", (data) => {
    const roomId = clean(data?.roomId, 36)
    const text = clean(data?.text, 500)
    // писать может только тот, кто вошёл в эту комнату
    const username = rooms.get(roomId)?.users.get(socket.id)
    if (!username || !text) return
    io.to(roomId).emit("chat:message", { id: randomUUID(), username, text })
  })

  socket.on("room:leave", (roomId) => {
    socket.leave(roomId)
    leave(roomId, socket.id)
  })

  socket.on("disconnect", () => {
    for (const roomId of rooms.keys()) leave(roomId, socket.id)
    console.log("disconnected:", socket.id)
  })
})

httpServer.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`)
})