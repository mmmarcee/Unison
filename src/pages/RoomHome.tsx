import "./RoomHome.css"
import RoomMain from "../components/RoomPage/Main/Main"
import Header from "../components/RoomPage/Header/Header"

export function RoomHome() {
  return (
    <div className="page-wrapper-room">
      <Header/>
      <RoomMain/>
    </div>
  )
}