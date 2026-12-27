import "./MainR.css"
import type { RoomInfo } from "../../../../server/src/types"
import Chat from "../Chat/Chat"
import Player from "../Player/Player"
type Props = {
  users: RoomInfo["users"]
  roomId: string
}


export default function RoomMain({ users , roomId }: Props) {
  return (
    <main className="room-main-wrapper">
      <section aria-label="Room content" className="room-main-section">
        <Player roomId={roomId} />
        <section className="room-users-panel" aria-labelledby="room-users-heading">
          <h2 id="room-users-heading">Участники</h2>
          <ul className="room-users-list">
            {users.map((user) => (
              <li key={user.id}>
                <span>{user.username}</span>
                {user.isHost && <span className="room-host-badge">Host</span>}
              </li>
            ))}
          </ul>
        </section>
      </section>
      <Chat roomId={roomId} />
    </main>
  )
}