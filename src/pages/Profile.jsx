import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Profile() {

  const {
    user,
    getExplorerLevel,
    userReflections
  } = useAuth()

  if (!user) {
    return (
      <div className="container">
        <h1>Perfil</h1>
        <p>Inicia sesión para ver tu progreso</p>
      </div>
    )
  }

  const level = getExplorerLevel(user.progress)

  const totalXP =
    user.progress.charactersViewed +
    user.progress.objectsViewed +
    userReflections.length +
    user.favorites.length

  /* XP SYSTEM SIMPLE */
  const xpForNextLevel = 10
  const xpPercent = Math.min((totalXP / xpForNextLevel) * 100, 100)

  /* BADGES */
  const badges = [
    {
      id: 'explorer',
      label: 'Explorador',
      unlocked: totalXP >= 1
    },
    {
      id: 'collector',
      label: 'Coleccionista',
      unlocked: user.favorites.length >= 3
    },
    {
      id: 'reflective',
      label: 'Reflexivo',
      unlocked: userReflections.length >= 3
    }
  ]

  /* PERFIL VIVO */
  const lastActivity = useMemo(() => {
    if (userReflections.length > 0) return "Escribiendo reflexiones"
    if (user.favorites.length > 0) return "Explorando personajes"
    return "Descubriendo la historia"
  }, [user, userReflections])

  return (

    <div className="container profile">

      {/* HERO */}

      <section className="page-hero">

        <div className="profile-header">

  <div className="profile-avatar small">
    {user.name.charAt(0).toUpperCase()}
  </div>

  <div className="profile-header-text">

    <p className="hero-tag">
      Companion Profile
    </p>

    <h1>
      {user.name}
    </h1>

  </div>

</div>

        <p className="page-description">
          {lastActivity}
        </p>

      </section>

      {/* LEVEL CARD */}

      <div className="profile-level-card">

        <h2 className="level-title">
          {level}
        </h2>

        {/* XP BAR */}

        <div className="xp-bar">
          <div
            className="xp-fill"
            style={{ width: `${xpPercent}%` }}
          />
        </div>

        <p className="xp-text">
          Progreso general de exploración
        </p>

      </div>

      {/* STATS GRID */}

      <div className="profile-grid">

        <div className="profile-card">
          <h3>Personajes</h3>
          <p>{user.progress.charactersViewed}</p>
        </div>

        <div className="profile-card">
          <h3>Objetos</h3>
          <p>{user.progress.objectsViewed}</p>
        </div>

        <div className="profile-card">
          <h3>Reflexiones</h3>
          <p>{userReflections.length}</p>
        </div>

        <div className="profile-card">
          <h3>Favoritos</h3>
          <p>{user.favorites.length}</p>
        </div>

      </div>

      {/* BADGES */}

      <div className="profile-section">

        <h2>Badges</h2>

        <div className="badge-grid">

          {badges.map((b) => (

            <div
              key={b.id}
              className={`badge ${b.unlocked ? 'unlocked' : 'locked'}`}
            >
              {b.label}
            </div>

          ))}

        </div>

      </div>

      {/* FAVORITOS */}

      <div className="profile-section">

        <h2>Favoritos</h2>

        {user.favorites.length === 0 ? (
          <p>No tienes favoritos todavía</p>
        ) : (
          <div className="profile-list">

            {user.favorites.map((f) => (
              <div key={f.id} className="profile-item">
                {f.name}
              </div>
            ))}

          </div>
        )}

      </div>

      {/* REFLEXIONES */}

      <div className="profile-section">

        <h2>Reflexiones</h2>

        {userReflections.length === 0 ? (
          <p>No has escrito reflexiones todavía</p>
        ) : (
          <div className="profile-list">

            {userReflections.map((r) => (
              <div key={r.id} className="profile-item">
                {r.text}
              </div>
            ))}

          </div>
        )}

      </div>

    </div>

  )

}