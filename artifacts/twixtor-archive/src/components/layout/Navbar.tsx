import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LogOut, User, LayoutDashboard, Home, Film, Users, Search, Bookmark } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/dramas", label: "Dramas" },
    { href: "/actors", label: "Actors" },
    { href: "/videos", label: "Browse" },
    { href: "/search", label: "Search" },
  ];

  const mobileNav = [
    { href: "/", label: "Home", icon: Home },
    { href: "/videos", label: "Browse", icon: Film },
    { href: "/search", label: "Cari", icon: Search },
    { href: "/actors", label: "Aktor", icon: Users },
    { href: user ? "/profile" : "/login", label: user ? "Profil" : "Masuk", icon: User },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/8 glass-panel">
        <div className="container mx-auto flex h-14 items-center px-4 md:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-base font-black tracking-[0.15em] text-white">
              TWIXTOR<span className="text-white/40">ARCHIVE</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex ml-8 gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  location === link.href ? "text-white" : "text-white/45"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="ml-auto flex items-center gap-2">
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/6"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Admin</span>
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="hidden sm:flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/6"
                >
                  <User className="h-3.5 w-3.5" />
                  {user.username}
                </Link>
                <button
                  onClick={logout}
                  className="hidden sm:flex items-center gap-1.5 text-xs text-white/35 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/6"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden sm:block text-sm font-medium text-white/50 hover:text-white transition-colors px-3 py-1.5"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="hidden sm:block text-sm font-semibold bg-white hover:bg-white/90 text-black px-4 py-1.5 rounded-lg transition-colors"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[400] border-t border-white/8 glass-panel-strong" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        <div className="flex items-stretch h-16">
          {mobileNav.map(({ href, label, icon: Icon }) => {
            const isActive = location === href || (href === "/videos" && location.startsWith("/videos"));
            return (
              <Link
                key={href}
                href={href}
                className={`flex-1 flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? "text-white" : "text-white/35"
                }`}
              >
                <Icon className={`h-5 w-5 transition-all ${isActive ? "scale-110" : ""}`} />
                <span className="text-[10px] font-medium leading-none">{label}</span>
                {isActive && (
                  <span className="absolute bottom-0 w-8 h-0.5 bg-white rounded-full" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
