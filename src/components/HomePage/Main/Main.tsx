import "./MainH.css"

export default function MainHome (){
return (
    <main className="main-wrapper">
        <div className="main-text-wrapper">
            <h1 >
                Watch together, even from a distance
                </h1>
                <h4 >Create a room, send the link to your friends, and start the video</h4>
        </div>
        <a className="create-room-btn" href="/create">
            Create a room
        </a>
    </main>
)
}