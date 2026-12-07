import { cn } from '../../lib/cn'

type DoodleProps = {
  className?: string
}

const stroke = '#0B2416'

export function TomatoDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={cn('h-20 w-20', className)} aria-hidden="true">
      <path
        d="M60 36C33 36 17 51 17 69c0 21 19 36 43 36s43-15 43-36c0-18-16-33-43-33Z"
        fill="#E8503A"
        stroke={stroke}
        strokeWidth="3"
      />
      <path
        d="M60 38c-2-8 2-16 10-20 1 8-3 15-10 20Zm0 0c-8-6-18-7-26-3 5 7 15 9 26 3Zm0 0c8-6 18-7 26-3-5 7-15 9-26 3Z"
        fill="#5BA82C"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="70" r="3.6" fill={stroke} />
      <circle cx="74" cy="70" r="3.6" fill={stroke} />
      <path d="M51 83c5 5 13 5 18 0" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <path d="M30 57c5-7 12-10 20-11" stroke="#FFD9C9" strokeWidth="4" strokeLinecap="round" opacity=".8" />
      <ellipse cx="39" cy="82" rx="6" ry="3.5" fill="#F47721" opacity=".35" />
      <ellipse cx="81" cy="82" rx="6" ry="3.5" fill="#F47721" opacity=".35" />
    </svg>
  )
}

export function AvocadoDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={cn('h-20 w-20', className)} aria-hidden="true">
      <path
        d="M60 13c15 0 22 17 27 33 7 24 2 53-27 53S26 70 33 46c5-16 12-33 27-33Z"
        fill="#2F7A3D"
        stroke={stroke}
        strokeWidth="3"
      />
      <path
        d="M60 24c11 0 17 13 21 27 5 19 1 41-21 41s-26-22-21-41c4-14 10-27 21-27Z"
        fill="#D9F59A"
        stroke={stroke}
        strokeWidth="2.5"
      />
      <circle cx="60" cy="74" r="14" fill="#9C6234" stroke={stroke} strokeWidth="2.5" />
      <circle cx="55" cy="72" r="2.4" fill="#FFFDF6" />
      <circle cx="65" cy="72" r="2.4" fill="#FFFDF6" />
      <path d="M56 80c2.5 2.5 5.5 2.5 8 0" stroke="#FFFDF6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function LeafDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={cn('h-20 w-20', className)} aria-hidden="true">
      <path d="M61 104c-4-27 0-51 14-70" stroke="#2F7A3D" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M61 66C39 66 27 52 25 32c22-1 35 12 36 34Z"
        fill="#C9F27A"
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M70 54c-2-19 9-32 28-36 3 20-8 33-28 36Z"
        fill="#5BA82C"
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M61 67c0-9 3-18 9-26M73 54c5-5 12-9 20-11" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity=".55" />
    </svg>
  )
}

export function CarrotDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={cn('h-20 w-20', className)} aria-hidden="true">
      <path
        d="M44 52c10-10 22-12 32-6 8 5 9 14 4 22-9 14-24 25-37 30-4 1-6-2-5-6 3-15 10-31 6-40Z"
        fill="#F47721"
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M58 44c-2-12 4-21 14-26 2 10-2 19-14 26Zm2 0c-9-8-19-10-28-7 6 8 16 11 28 7Z" fill="#5BA82C" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M54 64l10 4M48 77l9 3M43 89l7 2" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
      <circle cx="69" cy="62" r="2.5" fill={stroke} />
      <circle cx="82" cy="62" r="2.5" fill={stroke} />
      <path d="M72 71c3.5 2.5 7 2 9-1" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function SparkleDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={cn('h-8 w-8', className)} aria-hidden="true">
      <path d="M24 3c1.5 12 9 19.5 21 21-12 1.5-19.5 9-21 21-1.5-12-9-19.5-21-21C15 22.5 22.5 15 24 3Z" fill="#C9F27A" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

export function SquiggleDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 220 24" fill="none" className={cn('h-6 w-44', className)} aria-hidden="true">
      <path
        d="M4 16c18-9 31-9 48 0s31 8 47-1 31-8 47 1 31 8 47-1 22-7 23-2"
        stroke="#F47721"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ArrowDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 60" fill="none" className={cn('h-12 w-24', className)} aria-hidden="true">
      <path d="M4 14c22 30 50 38 88 26" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 7" />
      <path d="M79 30l16 8-6 16" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function FreshSticker({ className }: DoodleProps) {
  return (
    <div className={cn('grid h-32 w-32 place-items-center', className)} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_28s_linear_infinite] motion-reduce:animate-none">
        <defs>
          <path id="sticker-circle" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="#C9F27A" stroke={stroke} strokeWidth="2" />
        <text fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7.6" letterSpacing="2.6">
          <textPath href="#sticker-circle">100% FRESCO · HECHO HOY · BOGOTÁ · </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 60 60" className="relative h-12 w-12">
        <path d="M31 52C28 35 32 20 42 9" stroke="#14532D" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M31 32C17 32 9 23 8 10c14-1 22 8 23 22Z" fill="#5BA82C" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        <path d="M37 24C36 12 43 4 55 2c1 12-6 20-18 22Z" fill="#14532D" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export function BowlDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 160 120" fill="none" className={cn('h-24 w-32', className)} aria-hidden="true">
      <path d="M25 52h110c-3 33-24 52-55 52S28 85 25 52Z" fill="#14532D" stroke={stroke} strokeWidth="3" />
      <path d="M33 52c5-12 18-19 34-16 6-10 20-13 30-7 12-4 24 3 30 23" fill="#5BA82C" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="62" cy="42" r="7" fill="#E8503A" stroke={stroke} strokeWidth="2" />
      <circle cx="92" cy="36" r="6" fill="#F47721" stroke={stroke} strokeWidth="2" />
      <path d="M40 67c13 8 28 12 44 12s31-4 44-12" stroke="#5BA82C" strokeWidth="3" strokeLinecap="round" />
      <path d="M70 104h24" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
      <path d="M112 24c8-8 18-10 27-5" stroke="#F47721" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
