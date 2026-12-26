import "./MainR.css"
import type { RoomInfo } from "../../../../server/src/types"
import Chat from "../Chat/Chat"
type Props = {
  users: RoomInfo["users"]
  roomId: string
}


export default function RoomMain({ users , roomId }: Props) {
return (
    <main className="room-main-wrapper">
              <section aria-label="room main section" className="room-main-section" >
                <section aria-label="player">
                    <div id="player" className="player-container"></div>

                </section>
                <section aria-label="next video" className="next-video-container">
                    <input type="text" id="next-video-input" placeholder="Enter next video link" />
                    <button id="next-video-button">Load Video</button>
                </section>
                <p>In the room: {users.map((user) => user.username).join(", ")}</p>

            </section>
                            
                 <Chat roomId={roomId} />
     
    </main>
)
}