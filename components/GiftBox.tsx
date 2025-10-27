interface GiftBoxProps {
  isOpen: boolean;
}

export function GiftBox({ isOpen }: GiftBoxProps) {
  if (!isOpen) {
    return (
      <div className="animate-float">
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-2xl"
        >
          <rect x="40" y="80" width="120" height="100" fill="#ff4298" rx="8" />

          <rect x="35" y="70" width="130" height="20" fill="#ff5ea8" rx="4" />

          <rect x="95" y="70" width="10" height="110" fill="#ff86c1" />

          <ellipse cx="100" cy="50" rx="25" ry="15" fill="#ff5ea8" />
          <ellipse cx="85" cy="40" rx="20" ry="12" fill="#ff5ea8" />
          <ellipse cx="115" cy="40" rx="20" ry="12" fill="#ff5ea8" />
          <ellipse cx="100" cy="30" rx="15" ry="10" fill="#ff86c1" />

          <circle cx="70" cy="120" r="3" fill="#ffb3d6" opacity="0.7" />
          <circle cx="130" cy="110" r="3" fill="#ffb3d6" opacity="0.7" />
          <circle cx="90" cy="145" r="2" fill="#ffb3d6" opacity="0.7" />
          <circle cx="110" cy="155" r="2" fill="#ffb3d6" opacity="0.7" />
        </svg>
      </div>
    );
  }

  return (
    <div>
      <svg
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-2xl"
      >
        <rect x="40" y="90" width="120" height="90" fill="#ff4298" rx="8" />

        <rect x="95" y="90" width="10" height="90" fill="#ff86c1" />

        <g transform="translate(120, 40) rotate(25)">
          <rect x="-65" y="0" width="130" height="20" fill="#ff5ea8" rx="4" />
          <rect x="-5" y="0" width="10" height="30" fill="#ff86c1" />
        </g>

        <circle cx="60" cy="50" r="4" fill="#ffd700">
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="140" cy="60" r="4" fill="#ffd700">
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur="1.2s"
            repeatCount="indefinite"
            begin="0.2s"
          />
        </circle>
        <circle cx="100" cy="35" r="3" fill="#ffd700">
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur="0.8s"
            repeatCount="indefinite"
            begin="0.4s"
          />
        </circle>
        <circle cx="130" cy="45" r="3" fill="#ffd700">
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur="1.5s"
            repeatCount="indefinite"
            begin="0.6s"
          />
        </circle>

        <circle cx="70" cy="130" r="3" fill="#ffb3d6" opacity="0.7" />
        <circle cx="130" cy="120" r="3" fill="#ffb3d6" opacity="0.7" />
        <circle cx="90" cy="155" r="2" fill="#ffb3d6" opacity="0.7" />
        <circle cx="110" cy="165" r="2" fill="#ffb3d6" opacity="0.7" />
      </svg>
    </div>
  );
}
