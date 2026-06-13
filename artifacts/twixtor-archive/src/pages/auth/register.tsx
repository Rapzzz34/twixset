import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await register({ username, password });
    } catch {
      setError("Registrasi gagal. Username mungkin sudah dipakai.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <Link href="/" className="mb-8 text-center">
        <div className="text-2xl font-black tracking-[0.2em] text-white">TWIXTOR</div>
        <div className="text-[10px] tracking-[0.5em] text-white/30">ARCHIVE</div>
      </Link>

      <div className="w-full max-w-sm glass-panel p-8 rounded-2xl border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <div className="text-center mb-7">
          <h1 className="text-xl font-bold text-white mb-1">Buat Akun</h1>
          <p className="text-white/40 text-sm">Gabung & akses semua twixtor clips</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-white/50">Username</label>
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white/5 border-white/10 text-white h-11"
              required
              minLength={3}
              autoComplete="username"
              placeholder="min. 3 karakter"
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
              minLength={6}
              autoComplete="new-password"
              placeholder="min. 6 karakter"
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
            {loading ? "Mendaftar..." : "Daftar Sekarang"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-white/40 text-sm">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-white hover:text-white/80 transition-colors font-medium">
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
