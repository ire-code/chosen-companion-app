import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  useNavigate,
  useLocation
} from 'react-router-dom'

export default function Login() {

  const [name, setName] = useState('')

  const { login } = useAuth()

  const navigate = useNavigate()

  const location = useLocation()

  const from =
    location.state?.from || '/'

  const handleLogin = () => {

    if (!name.trim()) return

    login(name)

    navigate(from)
  }

  return (

    <div className="login-page">

      {/* BACKGROUND */}

      <div className="login-overlay" />

      {/* CARD */}

      <div className="login-card">

        <p className="hero-tag">
          Companion Access
        </p>

        <h1>
          Bienvenido
        </h1>

        <p className="login-description">
          Accede para guardar favoritos,
          seguir tu progreso y continuar
          explorando la experiencia.
        </p>

        {/* INPUT */}

        <input
          className="login-input"
          placeholder="Tu nombre"

          value={name}

          onChange={(e) =>
            setName(e.target.value)
          }
        />

        {/* BUTTON */}

        <button
          className="primary-btn login-btn"
          onClick={handleLogin}
        >
          Entrar a Companion
        </button>

      </div>

    </div>

  )

}