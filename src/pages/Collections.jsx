import { objects } from '../data/api'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Collections() {

  const { user, updateProgress } = useAuth()

  const navigate = useNavigate()

  const [message, setMessage] = useState('')

  const handleExplore = () => {

    if (!user) {
      navigate('/login', {
        state: { from: '/collections' }
      })
      return
    }

    updateProgress('objectsViewed')

    setMessage('Objeto explorado ✨')

    setTimeout(() => {
      setMessage('')
    }, 1500)
  }

  return (

    <div>

      {/* HERO */}

      <section className="page-hero">

        <p className="hero-tag">
          Historical Archive
        </p>

        <h1>
          Colecciones
        </h1>

        <p className="page-description">
          Descubre objetos históricos inspirados en el universo
          narrativo de The Chosen y explóralos desde una experiencia inmersiva.
        </p>

      </section>

      {/* MESSAGE */}

      {message && (
        <div className="message">
          {message}
        </div>
      )}

      {/* GRID */}

      <section className="collections-grid">

        {objects.map((o) => (

          <div
            key={o.id}
            className="object-card"
          >

            {/* IMAGE */}

            <div className="object-image">

              <img
                src={o.image}
                alt={o.name}
              />

              <div className="object-overlay">
                AR Experience
              </div>

            </div>

            {/* CONTENT */}

            <div className="object-content">

              <p className="object-type">
                {o.type}
              </p>

              <h3>
                {o.name}
              </h3>

              <p>
                {o.meaning}
              </p>

              <button
                className="primary-btn"
                onClick={handleExplore}
              >
                Explorar objeto
              </button>

            </div>

          </div>

        ))}

      </section>

    </div>

  )

}