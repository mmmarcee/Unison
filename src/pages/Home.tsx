import "./Home.css"
import Header from "../components/HomePage/Header/Header"
import MainHome from "../components/HomePage/Main/Main"
export function Home() {
  return (
    <div className="page-wrapper-home">
      <Header/>
    <MainHome/>
    </div>
  )
}