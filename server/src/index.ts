import { createServer } from "node:http"
import express from "express"
import { Server } from "socket.io"

const PORT = Number(process.env.PORT) || 3001
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5174"

const app = express()
app.get("/health", (_req, res) => {
  res.json({ ok: true })
})

// Socket.IO и Express работают на одном HTTP-сервере
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: { origin: CLIENT_URL },
})

io.on("connection", (socket) => {
  console.log("connected:", socket.id)

  socket.on("disconnect", () => {
    console.log("disconnected:", socket.id)
  })
})

httpServer.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`)
})
