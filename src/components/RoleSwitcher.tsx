import { useApp } from "@/context/AppContext";
import { User, Users, HeartHandshake } from "lucide-react";

export default function RoleSwitcher() {
  const { role, setRole } = useApp();

  const roles = [
    { key: "sponsor", label: "Sponsor", icon: HeartHandshake },
    { key: "recipient", label: "Recipient", icon: User },
    { key: "agent", label: "Agent", icon: Users },
  ] as const;

  return (
    <div className="flex items-center gap-1 bg-emerald-50 rounded-lg p-1">
      {roles.map((r) => {
        const Icon = r.icon;
        const active = role === r.key;
        return (
          <button
            key={r.key}
            onClick={() => setRole(r.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              active
                ? "bg-white text-emerald-800 shadow-sm"
                : "text-emerald-600 hover:text-emerald-800"
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{r.label}</span>
          </button>
        );
      })}
    </div>
  );
}