import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, Lock } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useEffect } from "react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user?.role === "admin") setLocation("/admin");
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login({ username, password }, "/admin");
    } catch {
      setError("Username atau password salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, white 0px, white 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, white 0px, white 1px, transparent 1px, transparent 40px)",
        }}
      />

      <Link href="/" className="absolute top-6 left-6 text-xs text-white/30 hover:text-white/60 transition-colors">
        ← Kembali ke web
      </Link>

      <div className="relative w-full max-w-sm">
        <div className="glass-panel-strong rounded-2xl p-8 border border-white/10">
          {/* Top accent line */}
          <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full" />

          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl glass-panel border border-white/15 flex items-center justify-center mx-auto mb-4">
              <Shield className="h-7 w-7 text-white/80" />
            </div>
            <h1 className="text-xl font-bold text-white mb-1">Admin Panel</h1>
            <p className="text-white/40 text-xs tracking-wide">TWIXTOR ARCHIVE</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-white/50 tracking-wide">USERNAME</label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-white/5 border-white/10 text-white h-11 text-sm focus:border-white/30"
                placeholder="admin"
                required
                autoComplete="username"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-white/50 tracking-wide">PASSWORD</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white/5 border-white/10 text-white h-11 text-sm focus:border-white/30"
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-11 mt-2 bg-white hover:bg-white/90 text-black font-semibold text-sm"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Lock className="h-4 w-4 animate-pulse" />
                  Masuk...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Masuk sebagai Admin
                </span>
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-[11px] text-white/20 mt-4">
          Halaman ini hanya untuk admin. Bukan admin?{" "}
          <Link href="/login" className="text-white/40 hover:text-white/60 transition-colors">
            Login biasa
          </Link>
        </p>
      </div>
    </div>
  );
}
