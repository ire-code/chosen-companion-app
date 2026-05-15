import { objects } from '../data/api'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Collections() {
  const { user, updateProgress } = useAuth()
  const navigate = useNavigate()

  return (
    <div>
      <h1>Colecciones</h1>

      {objects.map((o) => (
        <div
          key={o.id}
          style={{
            border: '1px solid #ddd',
            padding: 10,
            borderRadius: 8,
            marginBottom: 12
          }}
        >
          <h3>{o.name}</h3>
          <p>{o.type}</p>
          <p>{o.meaning}</p>

          <button
            onClick={() => {
              if (!user) {
                navigate('/login', { state: { from: '/collections' } })
                return
              }
              updateProgress('objectsViewed')
            }}
          >
            Explorar objeto
          </button>
        </div>
      ))}
    </div>
  )
}