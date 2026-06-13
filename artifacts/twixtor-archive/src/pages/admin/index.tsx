import { useGetAdminStats, getGetAdminStatsQueryKey } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useLocation } from "wouter";
import { useEffect } from "react";
import { Users, Film, Star, Download, Play, Shield, Megaphone, Settings2, Key } from "lucide-react";

export default function AdminDashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { data: stats, isLoading } = useGetAdminStats({ query: { queryKey: getGetAdminStatsQueryKey(), enabled: user?.role === "admin" } });

  useEffect(() => {
    if (authLoading) return;
    if (user && user.role !== "admin") setLocation("/");
    if (user === null) setLocation("/admin/login");
  }, [user, authLoading]);

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers, icon: Users },
    { label: "Total Videos", value: stats?.totalVideos, icon: Film },
    { label: "Total Dramas", value: stats?.totalDramas, icon: Star },
    { label: "Total Actors", value: stats?.totalActors, icon: Play },
    { label: "Total Downloads", value: stats?.totalDownloads, icon: Download },
  ];

  const navItems = [
    { href: "/admin/videos", label: "Videos", icon: Film, desc: "Kelola & upload clip" },
    { href: "/admin/dramas", label: "Dramas", icon: Star, desc: "Tambah / edit drama" },
    { href: "/admin/actors", label: "Actors", icon: Users, desc: "Tambah / edit aktor" },
    { href: "/admin/users", label: "Users", icon: Shield, desc: "Kelola member" },
    { href: "/admin/codes", label: "Kode Akses", icon: Key, desc: "TikTok access codes" },
    { href: "/admin/ads", label: "Iklan", icon: Megaphone, desc: "Kelola iklan pop-up" },
    { href: "/admin/settings", label: "Pengaturan", icon: Settings2, desc: "Backsound & lainnya" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 md:pb-0">
      <Navbar />
      <main className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl glass-panel border border-white/12 flex items-center justify-center">
            <Shield className="h-5 w-5 text-white/70" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
            <p className="text-xs text-white/35">Selamat datang, {user?.username}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
          {statCards.map((card) => (
            <div key={card.label} className="glass-panel rounded-xl p-4 border border-white/8">
              <card.icon className="h-5 w-5 mb-2 text-white/40" />
              <p className="text-2xl font-bold text-white">{isLoading ? "…" : (card.value ?? 0).toLocaleString()}</p>
              <p className="text-[11px] text-white/35 mt-0.5">{card.label}</p>
            </div>
          ))}
        </div>

        {/* Navigation grid */}
        <h2 className="text-sm font-medium text-white/40 uppercase tracking-widest mb-4">Manajemen</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="glass-panel rounded-xl p-4 border border-white/8 hover:border-white/20 transition-all group"
            >
              <item.icon className="h-5 w-5 text-white/40 group-hover:text-white/70 mb-2 transition-colors" />
              <p className="text-sm font-semibold text-white group-hover:text-white transition-colors">{item.label}</p>
              <p className="text-xs text-white/30 mt-0.5">{item.desc}</p>
            </Link>
          ))}
        </div>

        {/* Popular videos */}
        {stats?.popularVideos && stats.popularVideos.length > 0 && (
          <section>
            <h2 className="text-sm font-medium text-white/40 uppercase tracking-widest mb-4">Top Downloads</h2>
            <div className="grid grid-cols-1 gap-2">
              {stats.popularVideos.map((v, i) => (
                <Link key={v.id} href={`/admin/videos?id=${v.id}`} className="glass-panel rounded-xl p-3 border border-white/8 hover:border-white/20 transition-all flex items-center gap-3">
                  <span className="text-lg font-black text-white/15 w-7 text-center flex-shrink-0">#{i + 1}</span>
                  <div className="w-10 h-10 rounded-lg bg-black/40 flex-shrink-0 border border-white/8 overflow-hidden">
                    {v.thumbnailUrl ? <img src={v.thumbnailUrl} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-white/5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{v.title}</p>
                    <p className="text-xs text-white/30">{v.downloadCount?.toLocaleString()} downloads · {v.viewCount?.toLocaleString()} views</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
