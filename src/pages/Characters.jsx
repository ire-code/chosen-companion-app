import { useState } from 'react'
import { characters } from '../data/api'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Characters() {
  const { user, toggleFavorite, updateProgress } = useAuth()
  const navigate = useNavigate()

  const [message, setMessage] = useState('')

  const handleFavorite = (c) => {
    if (!user) {
      navigate('/login', { state: { from: '/characters' } })
      return
    }

    toggleFavorite(c)

    setMessage('Favoritos actualizados ✨')
    setTimeout(() => setMessage(''), 1500)
  }

  return (
  <div className="container">
    <h1>Personajes</h1>

    {message && <div className="message">{message}</div>}

    {characters.map((c) => (
      <div key={c.id} className="card">

        <h3>{c.name}</h3>
        <p>{c.role}</p>
        <p>{c.description}</p>

        <button onClick={() => handleFavorite(c)}>
          Añadir / Quitar favoritos
        </button>

        <button
          className="secondary"
          onClick={() => {
            if (!user) {
              navigate('/login', { state: { from: '/characters' } })
              return
            }
            updateProgress('charactersViewed')
          }}
        >
          He visto este personaje
        </button>

      </div>
    ))}
  </div>
)
}