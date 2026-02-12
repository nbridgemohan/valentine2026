'use client'

export default function PandaAvatar() {
  return (
    <div className="animate-bounce-slow">
      <svg
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Left Ear */}
        <circle cx="60" cy="50" r="25" fill="#2D2D2D" />
        <circle cx="60" cy="50" r="15" fill="#FFFFFF" />

        {/* Right Ear */}
        <circle cx="140" cy="50" r="25" fill="#2D2D2D" />
        <circle cx="140" cy="50" r="15" fill="#FFFFFF" />

        {/* Head */}
        <circle cx="100" cy="100" r="70" fill="#FFFFFF" />

        {/* Left Eye Patch */}
        <ellipse cx="75" cy="90" rx="18" ry="25" fill="#2D2D2D" />

        {/* Right Eye Patch */}
        <ellipse cx="125" cy="90" rx="18" ry="25" fill="#2D2D2D" />

        {/* Left Eye */}
        <circle cx="75" cy="90" r="8" fill="#FFFFFF" />
        <circle cx="77" cy="88" r="5" fill="#000000" />
        <circle cx="79" cy="87" r="2" fill="#FFFFFF" />

        {/* Right Eye */}
        <circle cx="125" cy="90" r="8" fill="#FFFFFF" />
        <circle cx="127" cy="88" r="5" fill="#000000" />
        <circle cx="129" cy="87" r="2" fill="#FFFFFF" />

        {/* Nose */}
        <ellipse cx="100" cy="110" rx="12" ry="10" fill="#2D2D2D" />

        {/* Mouth - Happy Smile */}
        <path
          d="M 85 120 Q 100 130 115 120"
          stroke="#2D2D2D"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Blush Left */}
        <circle cx="55" cy="105" r="12" fill="#FFB6C1" opacity="0.5" />

        {/* Blush Right */}
        <circle cx="145" cy="105" r="12" fill="#FFB6C1" opacity="0.5" />

        {/* Heart on head */}
        <g transform="translate(100, 30)">
          <path
            d="M 0 5 C 0 -3 -10 -8 -10 0 C -10 5 0 10 0 15 C 0 10 10 5 10 0 C 10 -8 0 -3 0 5"
            fill="#FF69B4"
            className="animate-pulse"
          />
        </g>
      </svg>
    </div>
  )
}
