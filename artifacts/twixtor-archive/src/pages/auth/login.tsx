import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login({ username, password });
    } catch {
      setError("Username atau password salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      {/* Logo */}
      <Link href="/" className="mb-8 text-center">
        <div className="text-2xl font-black tracking-[0.2em] text-white">TWIXTOR</div>
        <div className="text-[10px] tracking-[0.5em] text-white/30">ARCHIVE</div>
      </Link>

      <div className="w-full max-w-sm glass-panel p-8 rounded-2xl border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <div className="text-center mb-7">
          <h1 className="text-xl font-bold text-white mb-1">Selamat Datang</h1>
          <p className="text-white/40 text-sm">Masuk ke akun kamu</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/50">Username</label>
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white/5 border-white/10 text-white h-11"
              required
              autoComplete="username"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/50">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/5 border-white/10 text-white h-11"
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
            className="w-full h-11 mt-2 bg-white hover:bg-white/90 text-black font-semibold"
            disabled={loading}
          >
            {loading ? "Masuk..." : "Masuk"}
          </Button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <p className="text-white/40 text-sm">
            Belum punya akun?{" "}
            <Link href="/register" className="text-white hover:text-white/80 transition-colors font-medium">
              Daftar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
