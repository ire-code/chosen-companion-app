import { useAuth } from '../context/AuthContext'
import { useExplorerLevel } from '../hooks/useExplorerLevel'

export default function Profile() {
  const { user, getExplorerLevel } = useAuth()

  if (!user) return <h1>No logueado</h1>

  return (
  <div className="container">
    <h1>Perfil</h1>

    <div className="card">
      <h2>{user.name}</h2>
      <p>Nivel: {useExplorerLevel(user.progress)}</p>
    </div>

    <div className="card">
      <h3>Estadísticas</h3>
      <p>Personajes: {user.progress.charactersViewed}</p>
      <p>Objetos: {user.progress.objectsViewed}</p>
      <p>Reflexiones: {user.progress.reflectionsViewed}</p>
    </div>

    <div className="card">
      <h3>Favoritos</h3>

      {user.favorites.length === 0 ? (
        <p>No hay favoritos aún</p>
      ) : (
        user.favorites.map((f) => (
          <p key={f.id}>⭐ {f.name}</p>
        ))
      )}
    </div>
  </div>
)
}