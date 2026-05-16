import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { reflections as baseReflections } from '../data/api'

export default function Reflections() {

  const [text, setText] = useState('')

  const { user, addReflection, userReflections } = useAuth()

  const handleAdd = () => {
    if (!text.trim()) return

    addReflection(text)
    setText('')
  }

  // 🔥 COMBINAMOS AMBAS
  const allReflections = [
    ...baseReflections,
    ...userReflections
  ]

  return (

    <div>

      {/* HERO */}

      <section className="page-hero">

        <p className="hero-tag">
          Reflection Space
        </p>

        <h1>
          Reflexiones
        </h1>

        <p className="page-description">
          Un espacio contemplativo para pensamientos y recuerdos.
        </p>

      </section>

      {/* GRID (MISMO DISEÑO) */}

      <section className="reflections-grid">

        {allReflections.map((r) => (

          <div key={r.id} className="reflection-card">

            <div className="reflection-quote">
              “
            </div>

            <p className="reflection-text">
              {r.text}
            </p>

            <div className="reflection-footer">
              <span>
                {baseReflections.find(b => b.id === r.id)
                  ? 'Companion Reflection'
                  : user ? 'Tu reflexión' : 'Privada'}
              </span>
            </div>

          </div>

        ))}

      </section>

      {/* INPUT SOLO SI LOGUEADO */}

      {user && (

        <section style={{ marginTop: 40 }}>

          <textarea
            placeholder="Escribe tu reflexión..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button onClick={handleAdd}>
            Añadir reflexión
          </button>

        </section>

      )}

    </div>

  )

}