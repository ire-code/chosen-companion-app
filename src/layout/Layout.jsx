import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout({ children }) {
  const { user, logout } = useAuth()

  return (
    <div>
      <nav style={{ display: 'flex', gap: 10, padding: 10 }}>
        <Link to="/">Home</Link>
        <Link to="/characters">Personajes</Link>
        <Link to="/collections">Colecciones</Link>
        <Link to="/timeline">Timeline</Link>
        <Link to="/reflections">Reflexiones</Link>
        <Link to="/profile">Perfil</Link>

        {!user ? (
          <Link to="/login">Login</Link>
        ) : (
          <button onClick={logout}>Logout</button>
        )}
      </nav>

      <hr />

      <main>{children}</main>
    </div>
  )
}