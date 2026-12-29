const rows = [
  'FULL-STACK DEVELOPER',
  'DATA ANALYTICS',
  'AI & AUTOMATION',
  'NETWORK ENGINEERING',
  'ARD SOLUTIONS',
]

const background = `${import.meta.env.BASE_URL}images/founder-ardi.jpg`
const cutout = `${import.meta.env.BASE_URL}images/founder-ardi.png`

export default function PortraitStage({ alt, className = '', children }) {
  return (
    <div className={`portrait-stage ${className}`}>
      {/* Layer 1: original photo with its background */}
      <img src={background} alt="" aria-hidden="true" className="stage-layer" />
      {/* Layer 2: moving text */}
      <div className="stage-text" aria-hidden="true">
        {rows.map((row, index) => (
          <div className={index % 2 ? 'stage-row stage-row-reverse' : 'stage-row'} key={row}>
            <span>{`${row} âœ³ ${row} âœ³ `}</span>
            <span>{`${row} âœ³ ${row} âœ³ `}</span>
          </div>
        ))}
      </div>
      {/* Layer 3: transparent cutout, aligned with layer 1 */}
      <img src={cutout} alt={alt} className="stage-layer stage-cutout" />
      {children}
    </div>
  )
}
