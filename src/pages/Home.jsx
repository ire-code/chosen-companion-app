import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <div style={{ padding: 20 }}>
      
      <h1>Companion Experience</h1>

      <p>
        Una app para explorar, entender y vivir la historia más allá de la pantalla.
      </p>

      {user ? (
        <p>Bienvenido, {user.name}</p>
      ) : (
        <p>Explora como invitado o inicia sesión para guardar tu progreso</p>
      )}

      <hr />

      <h2>Explorar</h2>

      <ul>
        <li><Link to="/characters">Personajes</Link></li>
        <li><Link to="/collections">Colecciones</Link></li>
        <li><Link to="/timeline">Timeline</Link></li>
        <li><Link to="/reflections">Reflexiones</Link></li>
      </ul>

    </div>
  )
}