import "./Main.css"
import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { socket } from "../../socket"

export default function MainRoomCreate (){
type RoomData ={
username: string
roomName: string
videoLink: string
hostOnly: boolean
}

const [form , setForm] = useState<RoomData>({
  username: "",
  roomName: "",
  videoLink: "",
  hostOnly: false
})
const navigate = useNavigate()

function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()

  socket.emit("room:create", form, (result) => {
    if (!result.ok) {
      alert(result.error)
      return
    }
    sessionStorage.setItem(`host:${result.roomId}`, result.hostKey)
    navigate(`/room/${result.roomId}`, { state: { username: form.username } })
  })
}

return (
    
  <main className="create-room">
    <form className="create-room__card" onSubmit={handleSubmit}>
      <h1>New room</h1>
     

      <label className="field">
        Your nickname
        <input type="text" 
        placeholder="e.g. Timur Balenciaga"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })} />
      </label>

      <label className="field">
        Room name
        <input type="text" 
        placeholder="Movie club" 
        value={form.roomName}
        onChange={(e) => setForm({ ...form, roomName: e.target.value })}
        />
      </label>

      <label className="field">
        Video link
        <input type="url" 
        placeholder="YouTube or direct video link" 
        value={form.videoLink}
        onChange={(e) => setForm({ ...form, videoLink: e.target.value })}
        />
      </label>

      <label className="checkbox">
        <input type="checkbox"
          checked={form.hostOnly}
  onChange={(e) => setForm({ ...form, hostOnly: e.target.checked })}
   />
        Only the host controls the player
      </label>

      <button type="submit">Create room</button>
      <p className="create-room__hint create-room__hint--center">You’ll get a link to share with friends</p>
    </form>
  </main>

)
}