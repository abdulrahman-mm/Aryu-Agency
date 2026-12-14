/**
 * CSS replacement for the decorative glowingball.mp4.
 * Same violet glow feel, zero network requests, zero video decoding.
 */
export default function GlowOrb({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`glow-orb relative shrink-0 overflow-hidden bg-black ${className}`}
    >
      <span className="glow-orb-core" />
      <span className="glow-orb-ring" />
    </div>
  );
}
