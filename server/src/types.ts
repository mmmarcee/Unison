export type RoomData = {
  username: string
  roomName: string
  videoLink: string
  hostOnly: boolean
}

export type RoomInfo = {
  roomName: string
  videoLink: string
  hostOnly: boolean
  users: { id: string; username: string; isHost: boolean }[]
}

export type CreateResult = { ok: true; roomId: string; hostKey: string } | { ok: false; error: string }
export type JoinResult = { ok: true; room: RoomInfo } | { ok: false; error: string }

export type ChatMessage = { id: string; username: string; text: string }

export type VideoState = { videoLink: string; playing: boolean; time: number }

// события от браузера к серверу
export type ClientToServerEvents = {
  "room:create": (data: RoomData, done: (result: CreateResult) => void) => void
  "room:join": (data: { roomId: string; username: string; hostKey?: string }, done: (result: JoinResult) => void) => void
  "room:leave": (roomId: string) => void
  "video:get": (roomId: string, done: (state: VideoState | null) => void) => void
  "video:update": (data: VideoState & { roomId: string }) => void
  "chat:send": (data: { roomId: string; text: string }) => void
}

// события от сервера к браузеру
export type ServerToClientEvents = {
  "room:users": (users: RoomInfo["users"]) => void
  "video:state": (state: VideoState) => void
  "chat:message": (message: ChatMessage) => void
}