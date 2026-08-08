import { NavLink } from "react-router-dom";
import { LayoutGrid, CalendarDays, Trophy, User } from "lucide-react";

const items = [
  { to: "/dashboard", label: "Home", icon: LayoutGrid },
  { to: "/day/12", label: "Today", icon: CalendarDays },
  { to: "/dashboard#standing", label: "Standing", icon: Trophy },
  { to: "/dashboard#profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-surface-line bg-ink/95 backdrop-blur supports-[backdrop-filter]:bg-ink/80">
      <div className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                isActive ? "text-ember" : "text-muted hover:text-ink2"
              }`
            }
          >
            <Icon className="w-5 h-5" strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
