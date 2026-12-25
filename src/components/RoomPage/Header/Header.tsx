import "../../../index.css"
import { useParams } from "react-router-dom"


export default function Header() {  
  const {roomId} = useParams<{roomId: string}>()
  return (
    <header>
     <div>
        <a href="/">
            
          <h1 className="logo-name">Unison</h1>
        </a>
     </div>

          <div>
      <h1>Room id: {roomId}</h1>
     </div>
    </header>
  )
}