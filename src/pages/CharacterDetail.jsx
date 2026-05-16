import { useParams, Link } from 'react-router-dom'
import { characters } from '../data/api'
import { useAuth } from '../context/AuthContext'

export default function CharacterDetail() {

  const { id } = useParams()

  const { user, toggleFavorite } = useAuth()

  const character =
    characters.find(c => c.id === Number(id))

  if (!character) {
    return <p>Personaje no encontrado</p>
  }

  const isFav =
    user?.favorites?.some(f => f.id === character.id)

  return (

    <div className="container">

      {/* BACK */}

      <Link to="/characters">
        ← Volver
      </Link>

      {/* HERO */}

      <div className="character-hero">

        <h1>
          {character.name}
        </h1>

        <p className="character-role">
          {character.role}
        </p>

      </div>

      {/* IMAGE (si tienes) */}

      {character.image && (

        <img
          src={character.image}
          alt={character.name}
          className="character-image"
        />

      )}

      {/* DESCRIPTION */}

      <p className="character-description">
        {character.description}
      </p>

      {/* ACTIONS */}

      <button
        className="primary-btn"
        onClick={() => toggleFavorite(character)}
      >

        {isFav
          ? 'Quitar de favoritos'
          : 'Añadir a favoritos'
        }

      </button>

    </div>

  )

}