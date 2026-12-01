import gato from '../../img/OMOCAT_Logo.webp'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img
            className="logo-icon"
            src={gato}
            alt="logo"
          />
          <div className="nome-logo">perfils</div>
        </div>

        <nav className="nav">
          <a href="#" className="btn-inicio">meu perfil</a>
          <a href="#" className='btn-outros'>outros Perfis</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
