// The signature element: a 60-cell strip echoing a GitHub contribution graph
// — because the whole product is literally about 60 daily commits. Used on
// the landing hero (aspirational, mostly empty) and the dashboard (real
// progress, mixed states).
export default function CommitStrip({
  submissions = [],
  currentDay = 1,
  totalDays = 60,
  size = "md",
}) {
  const cellClass = size === "sm" ? "w-2 h-2" : "w-2.5 h-2.5";
  const gapClass = size === "sm" ? "gap-[3px]" : "gap-1";

  const cells = Array.from({ length: totalDays }, (_, i) => {
    const day = i + 1;
    const sub = submissions.find((s) => s.day === day);
    let cls = "bg-surface-line"; // future / untouched
    let title = `Day ${day} — upcoming`;

    if (sub?.status === "submitted") {
      cls = "bg-commit";
      title = `Day ${day} — submitted`;
    } else if (sub?.status === "missed") {
      cls = "bg-danger/40 ring-1 ring-danger/60";
      title = `Day ${day} — missed`;
    } else if (day === currentDay) {
      cls = "bg-ember ring-2 ring-ember/40 animate-pulse";
      title = `Day ${day} — today`;
    } else if (day < currentDay) {
      cls = "bg-surface-line";
      title = `Day ${day}`;
    }

    return (
      <div
        key={day}
        title={title}
        className={`${cellClass} rounded-[2px] ${cls}`}
      />
    );
  });

  return <div className={`flex flex-wrap ${gapClass}`}>{cells}</div>;
}
