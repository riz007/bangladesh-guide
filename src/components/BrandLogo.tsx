interface BrandLogoProps {
  initials: string
  bg: string       // hex background
  text?: string    // hex text (defaults to white)
  size?: 'sm' | 'md' | 'lg'
  shape?: 'circle' | 'rounded'
  icon?: string    // optional emoji overlay
}

const sizeMap = {
  sm: { outer: 'w-10 h-10', text: 'text-sm font-bold' },
  md: { outer: 'w-14 h-14', text: 'text-lg font-bold' },
  lg: { outer: 'w-16 h-16', text: 'text-xl font-bold' },
}

export default function BrandLogo({
  initials,
  bg,
  text = '#ffffff',
  size = 'md',
  shape = 'rounded',
  icon,
}: BrandLogoProps) {
  const s = sizeMap[size]
  const radius = shape === 'circle' ? 'rounded-full' : 'rounded-xl'

  return (
    <div
      className={`${s.outer} ${radius} flex items-center justify-center flex-shrink-0 shadow-sm relative overflow-hidden`}
      style={{ backgroundColor: bg }}
    >
      {/* subtle inner gradient for depth */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${bg}ff 0%, ${bg}cc 100%)`,
        }}
      />
      {icon ? (
        <span className="relative z-10 text-2xl">{icon}</span>
      ) : (
        <span className={`relative z-10 ${s.text} tracking-tight`} style={{ color: text }}>
          {initials}
        </span>
      )}
    </div>
  )
}
