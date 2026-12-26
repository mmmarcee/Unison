import "./MainR.css"
import type { RoomInfo } from "../../../../server/src/types"

type Props = {
  users: RoomInfo["users"]
}


export default function RoomMain({ users }: Props) {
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
                            
                 <aside aria-label="chat" className="chat-container">
                    <div className="chat-header">
                        <h3>Chat</h3>
                    </div>
                    <div className="chat-messages" id="chat-messages"></div>
                    <form id="chat-form" className="chat-form">
                        <input type="text" id="chat-input" placeholder="Type a message..." />
                        <button type="submit">Send</button>
                    </form>
                </aside>
     
    </main>
)
}