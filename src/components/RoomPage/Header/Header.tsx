import "../../../index.css"
import { useParams } from "react-router-dom"
import logo from "../../../assets/logo (1).svg"

export default function Header() {  
  const {roomId} = useParams<{roomId: string}>()
  return (
    <header>
     <div>
         <a className="home-brand" href="/">
        <img src={logo} alt="" />
        <h1 className="logo-name">Unison</h1>
      </a>
     </div>

          <div>
      <h1>Room id: {roomId}</h1>
     </div>
    </header>
  )
}