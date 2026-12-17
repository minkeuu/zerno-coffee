export function BeanIcon({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <ellipse
        cx="16"
        cy="16"
        rx="13"
        ry="8.6"
        transform="rotate(-35 16 16)"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M8.6 23.4C12.9 19.1 19.1 12.9 23.4 8.6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function BagIcon({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M6 8h12l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.8H9a1.8 1.8 0 0 1-1.8-1.8L6 8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 10.5V6.5a3 3 0 0 1 6 0v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PlusIcon({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M10 4.5v11M4.5 10h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function CheckIcon({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="m5 12.5 4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SteamCup({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={`steam ${className}`} {...props}>
      <path className="wisp" d="M24 6c-2 3 2 5 0 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path className="wisp" d="M32 4c-2 3 2 5 0 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path className="wisp" d="M40 6c-2 3 2 5 0 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 24h30v14a12 12 0 0 1-12 12H26a12 12 0 0 1-12-12V24Z" stroke="currentColor" strokeWidth="2.6" />
      <path d="M44 28h3a6 6 0 0 1 0 12h-3" stroke="currentColor" strokeWidth="2.6" />
      <path d="M10 56h38" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}