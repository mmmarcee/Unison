import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { Room } from './pages/Room'
import { RoomHome } from './pages/RoomHome'
export function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Room />} />
        <Route path="/room/:roomId" element={<RoomHome />} />
      </Routes>
    </BrowserRouter>
  )
}