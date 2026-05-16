import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <div>

      {/* HERO */}

      <section className="hero">

        <div className="hero-overlay">

          <p className="hero-tag">
            The Chosen Companion Experience
          </p>

          <h1 className="hero-title">
            Explora la historia más allá de la pantalla
          </h1>

          <p className="hero-description">
            Descubre personajes, objetos históricos, reflexiones y momentos clave
            del universo narrativo de The Chosen desde una experiencia inmersiva.
          </p>

          <div className="hero-buttons">

            <Link to="/characters">
              <button className="primary-btn">
                Explorar personajes
              </button>
            </Link>

            <Link to="/collections">
              <button className="secondary-btn">
                Ver colecciones
              </button>
            </Link>

          </div>

        </div>

      </section>

      {/* USER MESSAGE */}

      <section style={{ marginTop: 50 }}>

        {user ? (

          <div className="message">
            Bienvenido de nuevo, {user.name}
          </div>

        ) : (

          <div className="message">
            Explora como invitado o inicia sesión para guardar tu progreso y favoritos.
          </div>

        )}

      </section>

      {/* FEATURED */}

      <section style={{ marginTop: 50 }}>

        <h2 style={{ marginBottom: 20 }}>
          Explorar la experiencia
        </h2>

        <div className="featured-grid">

          <Link to="/characters" className="card featured-card">
            <h3>Personajes</h3>

            <p>
              Descubre la historia y evolución de los protagonistas.
            </p>
          </Link>

          <Link to="/collections" className="card featured-card">
            <h3>Colecciones</h3>

            <p>
              Explora objetos históricos y piezas interactivas.
            </p>
          </Link>

          <Link to="/timeline" className="card featured-card">
            <h3>Timeline</h3>

            <p>
              Recorre cronológicamente los eventos clave de la serie.
            </p>
          </Link>

          <Link to="/reflections" className="card featured-card">
            <h3>Reflexiones</h3>

            <p>
              Guarda pensamientos y citas inspiradas en cada episodio.
            </p>
          </Link>

        </div>

      </section>

    </div>
  )
}