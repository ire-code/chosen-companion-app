import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import {
  FiHome,
  FiUsers,
  FiBox,
  FiClock,
  FiBookOpen,
  FiUser
} from 'react-icons/fi'

export default function Layout({ children }) {

  const { user, logout } = useAuth()

  return (

    <div>

      {/* DESKTOP HEADER */}

      <header className="header desktop-nav">

        <Link
          to="/"
          className="logo"
        >
          Companion
        </Link>

        <nav className="nav">

          <Link to="/">
            Home
          </Link>

          <Link to="/characters">
            Personajes
          </Link>

          <Link to="/collections">
            Colecciones
          </Link>

          <Link to="/timeline">
            Timeline
          </Link>

          <Link to="/reflections">
            Reflexiones
          </Link>

          <Link to="/profile">
            Perfil
          </Link>

          {!user ? (

            <Link to="/login">
              Login
            </Link>

          ) : (

            <button
              className="secondary-btn"
              onClick={logout}
            >
              Logout
            </button>

          )}

        </nav>

      </header>

      {/* CONTENT */}

      <main className="container">
        {children}
      </main>

      {/* MOBILE TAB BAR */}

      <nav className="mobile-tabbar">

        <Link to="/">
          <FiHome />
        </Link>

        <Link to="/characters">
          <FiUsers />
        </Link>

        <Link to="/collections">
          <FiBox />
        </Link>

        <Link to="/timeline">
          <FiClock />
        </Link>

        <Link to="/reflections">
          <FiBookOpen />
        </Link>

        <Link to="/profile">
          <FiUser />
        </Link>

      </nav>

    </div>

  )

}