import React from 'react'

export default function Background(){
  return (
    <div className="bg-wrap" aria-hidden>
      <div className="gradient-layer" />
      <svg className="bg-orbs" viewBox="0 0 900 700" preserveAspectRatio="xMidYMid slice">
        <g fillOpacity="0.08" fill="#7c4dff">
          <circle className="orb o1" cx="100" cy="80" r="90" />
          <circle className="orb o2" cx="780" cy="140" r="140" />
          <circle className="orb o3" cx="460" cy="520" r="180" />
          <circle className="orb o4" cx="40" cy="480" r="110" />
        </g>
      </svg>
    </div>
  )
}
