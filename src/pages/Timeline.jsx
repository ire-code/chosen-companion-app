import { useState } from 'react'
import { timelineEvents } from '../data/api'

export default function Timeline() {

  const [expanded, setExpanded] = useState(null)

  return (

    <div className="container timeline-scroll">

      {/* HEADER */}

      <section className="page-hero">

        <p className="hero-tag">
          Narrative Timeline
        </p>

        <h1>
          Historia de Pedro
        </h1>

        <p className="page-description">
          Un recorrido emocional por los momentos clave.
        </p>

      </section>

      {/* TIMELINE FLOW */}

      <div className="timeline-flow">

        {timelineEvents.map((event, index) => (

          <div key={event.id} className="timeline-block">

            {/* LINE / DOT VISUAL */}

            <div className="timeline-marker">
              <span className="dot" />
              {index !== timelineEvents.length - 1 && (
                <div className="line" />
              )}
            </div>

            {/* CONTENT */}

            <div
              className={`timeline-content ${
                expanded === event.id ? 'open' : ''
              }`}
              onClick={() =>
                setExpanded(
                  expanded === event.id
                    ? null
                    : event.id
                )
              }
            >

              <span className="year">
                {event.year}
              </span>

              <h2>
                {event.title}
              </h2>

              <p>
                {event.description}
              </p>

              {expanded === event.id && (
                <div className="extra">
                  <p>
                    {event.episode}
                  </p>
                </div>
              )}

            </div>

          </div>

        ))}

      </div>

    </div>

  )

}