import { PLAY_STORE_URL } from '../config.js'

export default function PlayStoreButton({ large = false }) {
  return (
    <a
      className={`play-btn ${large ? "large" : ""}`}
      href={"https://play.google.com/store/apps/details?id=com.nupippo.app"}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 512 512" width="34" height="34" aria-hidden="true">
        <path
          fill="#00d2ff"
          d="M48 59v394c0 8 5 15 12 19L275 256 60 40c-7 4-12 11-12 19z"
        />
        <path
          fill="#3cc954"
          d="M345 186 275 256l70 70 90-52c15-9 15-30 0-38l-90-50z"
        />
        <path fill="#ff4e98" d="M275 256 60 472c7 4 17 4 25-1l260-145-70-70z" />
        <path fill="#ffc62e" d="M345 186 85 41c-8-5-18-5-25-1l215 216 70-70z" />
      </svg>
      <span className="play-text">
        <small>Get it on</small>
        <strong>Google Play</strong>
      </span>
    </a>
  );
}
