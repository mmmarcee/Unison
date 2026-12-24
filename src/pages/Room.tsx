import "./RoomHome.css"
import RoomMain from "../components/RoomPage/Main/Main"
import Header from "../components/RoomPage/Header/Header"

import { useParams } from "react-router-dom"

function roomId(){
  const {roomId} = useParams<{roomId: string}>()
  return {roomId}
}

export function RoomHome() {
  return (
    <div className="page-wrapper-room">
      <Header/>
      
      <RoomMain/>
    </div>
  )
}