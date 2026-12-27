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
              <section aria-label="room main section" className="room-main-section" >
                <Player roomId={roomId} />
                <p>In the room: {users.map((user) => user.username).join(", ")}</p>

            </section>
                            
                 <Chat roomId={roomId} />
     
    </main>
)
}