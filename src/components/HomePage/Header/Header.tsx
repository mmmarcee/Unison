import "../../../index.css"

export default function Header() {
  return (
    <header>
     <div>
        <a href="/">
            
          <h1 className="logo-name">Unison</h1>
        </a>
     </div>

          <div>
        <button className="sign-in-btn">Sign In</button>
     </div>
    </header>
  )
}