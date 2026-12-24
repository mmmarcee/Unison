import "./Main.css"

export default function MainRoomCreate (){
return (
    
  <main className="create-room">
    <form className="create-room__card">
      <h1>New room</h1>
     

      <label className="field">
        Your nickname
        <input type="text" placeholder="e.g. Timur Balenciaga" />
      </label>

      <label className="field">
        Room name
        <input type="text" placeholder="Movie club" />
      </label>

      <label className="field">
        Video link
        <input type="url" placeholder="YouTube or direct video link" />
      </label>

      <label className="checkbox">
        <input type="checkbox" />
        Only the host controls the player
      </label>

      <button type="submit">Create room</button>
      <p className="create-room__hint create-room__hint--center">You’ll get a link to share with friends</p>
    </form>
  </main>

)
}