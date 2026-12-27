import "../../../index.css"
import "./Header.css"
import logo from "../../../assets/logo (1).svg"

export default function Header() {
  return (
    <header className="home-header">
      <a className="home-brand" href="/">
        <img src={logo} alt="" />
        <h1 className="logo-name">Unison</h1>
      </a>
    </header>
  )
}