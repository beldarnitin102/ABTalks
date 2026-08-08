export default function Logo({ className = "" }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="relative w-7 h-7 rounded-lg bg-gradient-to-br from-ember to-ember-dim flex items-center justify-center">
        <span className="font-mono text-xs font-bold text-ink">AB</span>
      </div>
      <span className="font-display font-bold text-lg tracking-tight text-ink2">
        AB<span className="text-ember">Talks</span>
      </span>
    </div>
  );
}
