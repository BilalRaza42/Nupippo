import logo from '../assets/logo.jpeg'

// The logo image has a little white margin, so we zoom in slightly inside a rounded frame.
export default function Logo({ size = 64, className = '' }) {
  return (
    <span className={`logo-mark ${className}`} style={{ width: size, height: size }}>
      <img src={logo} alt="NuPippo logo" />
    </span>
  )
}
