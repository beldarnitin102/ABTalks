import { Flame } from "lucide-react";

export default function StreakFlame({ streak = 0, size = "md" }) {
  const isZero = streak === 0;
  const dims = size === "lg" ? "w-9 h-9" : "w-5 h-5";
  return (
    <div className="inline-flex items-center gap-1.5">
      <Flame
        className={`${dims} ${isZero ? "text-muted" : "text-ember"}`}
        fill={isZero ? "none" : "currentColor"}
        strokeWidth={isZero ? 1.5 : 0}
      />
      <span
        className={`font-mono font-semibold ${size === "lg" ? "text-3xl" : "text-base"} ${isZero ? "text-muted" : "text-ink2"}`}
      >
        {streak}
      </span>
    </div>
  );
}
