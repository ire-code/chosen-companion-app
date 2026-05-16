import { useState } from 'react'
import { characters } from '../data/api'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function Characters() {

  const { user, toggleFavorite, updateProgress } = useAuth()

const favorites = user?.favorites || []

  const navigate = useNavigate()

  const [message, setMessage] = useState('')

  const handleFavorite = (c) => {

    if (!user) {
      navigate('/login', {
        state: { from: '/characters' }
      })
      return
    }

    toggleFavorite(c)

    setMessage('Favoritos actualizados ✨')

    setTimeout(() => {
      setMessage('')
    }, 1500)
  }

  return (

    <div>

      {/* HEADER */}

      <section className="page-hero">

        <p className="hero-tag">
          Companion Archive
        </p>

        <h1>
          Personajes
        </h1>

        <p className="page-description">
          Explora los personajes principales, sus motivaciones
          y su evolución a lo largo de la historia.
        </p>

      </section>

      {/* FEEDBACK */}

      {message && (
        <div className="message">
          {message}
        </div>
      )}

      {/* GRID */}

      <section className="characters-grid">

        {characters.map((c) => {

          const isFavorite = favorites?.some(
            (fav) => fav.id === c.id
          )

          return (

            <div
              key={c.id}
              className="character-card"
            >

              {/* IMAGE */}

              <div className="character-image">

                <img
                  src={c.image}
                  alt={c.name}
                />

              </div>

              {/* CONTENT */}

              <div className="character-content">

                <p className="character-role">
                  {c.role}
                </p>

                <h3>
  <Link to={`/characters/${c.id}`}>
    {c.name}
  </Link>
</h3>

                <p>
                  {c.description}
                </p>

                {/* ACTIONS */}

                <div className="character-actions">

                  <button
                    className={
                      isFavorite
                        ? 'primary-btn'
                        : 'secondary-btn'
                    }
                    onClick={() => handleFavorite(c)}
                  >
                    {isFavorite
                      ? 'En favoritos'
                      : 'Guardar'}
                  </button>

                  <button
                    className="secondary-btn"
                    onClick={() => {

                      if (!user) {
                        navigate('/login', {
                          state: { from: '/characters' }
                        })
                        return
                      }

                      updateProgress(
                        'charactersViewed'
                      )

                      setMessage(
                        'Progreso actualizado ✨'
                      )

                      setTimeout(() => {
                        setMessage('')
                      }, 1500)

                    }}
                  >
                    Marcar visto
                  </button>

                </div>

              </div>

            </div>

          )

        })}

      </section>

    </div>

  )

}