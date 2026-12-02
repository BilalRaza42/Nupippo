import nupippomob from '../assets/nupippo-playstore.jpeg'

// A phone-shaped frame. Pass src for a real screenshot, otherwise the default mobile image is shown.
export default function PhoneFrame({ src = nupippomob, alt = 'NuPippo app screenshot', className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-notch" />
      <div className="phone-screen">
        <img src={src || nupippomob} alt={alt} />
      </div>
    </div>
  )
}
