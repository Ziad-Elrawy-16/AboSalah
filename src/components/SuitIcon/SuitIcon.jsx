export default function SuitIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 120 150" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M42 8 60 30 78 8 104 22 112 62 96 66 96 140 24 140 24 66 8 62 16 22Z" />
      <path d="M60 30V140M60 30 48 70 60 90M60 30l12 40-12 20" /><circle cx="60" cy="108" r="2" /><circle cx="60" cy="124" r="2" />
    </svg>
  );
}
