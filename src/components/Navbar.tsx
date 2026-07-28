import { Link } from "react-router-dom";
import { Menu, X, Heart, Users, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import RoleSwitcher from "./RoleSwitcher";

export default function Navbar() {
  const { role, isNavOpen, setNavOpen } = useApp();

  const navLinks = [
    { label: "Discover", href: "/discover", icon: Users, show: true },
    { label: "Dashboard", href: "/dashboard", icon: User, show: role === "sponsor" },
    { label: "Impact", href: "/impact", icon: Heart, show: role === "sponsor" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
              <SproutIcon />
            </div>
            <span className="font-bold text-lg text-emerald-900">SeedGlow</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.filter((l) => l.show).map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-900 transition-colors"
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Link>
            ))}
            <RoleSwitcher />
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setNavOpen(!isNavOpen)}
            className="md:hidden p-2 rounded-lg text-emerald-700 hover:bg-emerald-50"
            aria-label="Toggle menu"
          >
            {isNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isNavOpen && (
        <div className="md:hidden border-t border-emerald-100 bg-white px-4 py-4 space-y-3">
          {navLinks.filter((l) => l.show).map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setNavOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50"
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-emerald-100">
            <RoleSwitcher />
          </div>
        </div>
      )}
    </nav>
  );
}

function SproutIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M12 22V8" />
      <path d="M12 8C8 8 4 10 4 14c0-4 4-6 8-6s8 2 8 6c0-4-4-6-8-6z" />
      <path d="M12 2C8 2 4 4 4 8c0-4 4-6 8-6s8 2 8 6c0-4-4-6-8-6z" />
    </svg>
  );
}