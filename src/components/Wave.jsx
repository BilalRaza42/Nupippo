// Soft wavy divider between sections. Use flip to put the wave on the bottom edge.
export default function Wave({ fill = '#1767D6', flip = false }) {
  return (
    <svg
      className={`wave ${flip ? 'flip' : ''}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0,40 C240,90 480,0 720,30 C960,60 1200,90 1440,35 L1440,80 L0,80 Z" fill={fill} />
    </svg>
  )
}
