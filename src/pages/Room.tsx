import "./RoomHome.css"
import RoomMain from "../components/RoomPage/Main/Main"
import Header from "../components/RoomPage/Header/Header"

import { useEffect } from "react"
import { socket } from "../socket"

export function Room() {

  useEffect(() => {
  const onConnect = () => console.log("connected", socket.id)

  if (socket.connected) onConnect()
  socket.on("connect", onConnect)

  return () => {
    socket.off("connect", onConnect)
  }
}, [])
  return (
    <div className="page-wrapper-room">
      <Header/>
      
      <RoomMain/>
    </div>
  )
}