import { reflections } from '../data/api'

export default function Reflections() {
  return (
    <div>
      <h1>Reflexiones</h1>

      {reflections.map((r) => (
        <p key={r.id}>“{r.text}”</p>
      ))}
    </div>
  )
}