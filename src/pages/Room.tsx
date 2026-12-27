import "./RoomHome.css"
import RoomMain from "../components/RoomPage/Main/Main"
import Header from "../components/RoomPage/Header/Header"

import { useEffect, useState, type FormEvent } from "react"
import { useLocation, useParams } from "react-router-dom"
import { socket } from "../socket"
import type { RoomInfo } from "../../server/src/types"

export function Room() {
  const { roomId = "" } = useParams()
  const location = useLocation()

  const [username, setUsername] = useState<string>(location.state?.username ?? "")
  const [draft, setDraft] = useState("")
  const [users, setUsers] = useState<RoomInfo["users"]>([])
  const [error, setError] = useState("")

  useEffect(() => {
    if (!username) return

    const join = () => {
      const hostKey = sessionStorage.getItem(`host:${roomId}`) ?? undefined

      socket.emit("room:join", { roomId, username, hostKey }, (result) => {
        if (result.ok) setUsers(result.room.users)
        setError(result.ok ? "" : result.error)
      })
    }

    socket.on("room:users", setUsers)
    socket.on("connect", join)
    if (socket.connected) join()

    return () => {
      socket.off("room:users", setUsers)
      socket.off("connect", join)
      socket.emit("room:leave", roomId)
    }
  }, [roomId, username])

  function handleJoin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setUsername(draft.trim())
  }

  if (!username) {
    return (
      <main className="room-join-page">
        <form className="room-join-card" onSubmit={handleJoin}>
          <span className="room-join-eyebrow">UNISON ROOM</span>
          <h1>Join the room</h1>
          <p>Enter the name that other participants will see.</p>
          <label htmlFor="room-nickname">Your name</label>
          <input
            id="room-nickname"
            autoComplete="nickname"
            placeholder="For example, Alex"
            maxLength={20}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit">Join</button>
        </form>
      </main>
    )
  }

  if (error) return <p>{error}</p>

  return (
    <div className="page-wrapper-room">
      <Header />
    
      <RoomMain users={users} roomId={roomId} />
    </div>
  )
}