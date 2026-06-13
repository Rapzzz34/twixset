import { useGetAdminStats, getGetAdminStatsQueryKey } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Users, Film, Star, Download, Play, Shield, Megaphone, Settings2, Key } from "lucide-react";
import GlassIcons from "@/components/GlassIcons";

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
    { icon: <Film size={22} />, color: "purple", label: "Videos", onClick: () => setLocation("/admin/videos") },
    { icon: <Star size={22} />, color: "pink", label: "Dramas", onClick: () => setLocation("/admin/dramas") },
    { icon: <Users size={22} />, color: "blue", label: "Actors", onClick: () => setLocation("/admin/actors") },
    { icon: <Shield size={22} />, color: "indigo", label: "Users", onClick: () => setLocation("/admin/users") },
    { icon: <Key size={22} />, color: "green", label: "Kode", onClick: () => setLocation("/admin/codes") },
    { icon: <Megaphone size={22} />, color: "orange", label: "Iklan", onClick: () => setLocation("/admin/ads") },
    { icon: <Settings2 size={22} />, color: "teal", label: "Setting", onClick: () => setLocation("/admin/settings") },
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

        {/* Navigation — GlassIcons */}
        <h2 className="text-sm font-medium text-white/40 uppercase tracking-widest mb-2">Manajemen</h2>
        <GlassIcons items={navItems} />

        {/* Popular videos */}
        {stats?.popularVideos && stats.popularVideos.length > 0 && (
          <section className="mt-2">
            <h2 className="text-sm font-medium text-white/40 uppercase tracking-widest mb-4">Top Downloads</h2>
            <div className="grid grid-cols-1 gap-2">
              {stats.popularVideos.map((v, i) => (
                <button
                  key={v.id}
                  onClick={() => setLocation(`/admin/videos`)}
                  className="glass-panel rounded-xl p-3 border border-white/8 hover:border-white/20 transition-all flex items-center gap-3 text-left w-full"
                >
                  <span className="text-lg font-black text-white/15 w-7 text-center flex-shrink-0">#{i + 1}</span>
                  <div className="w-10 h-10 rounded-lg bg-black/40 flex-shrink-0 border border-white/8 overflow-hidden">
                    {v.thumbnailUrl ? <img src={v.thumbnailUrl} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-white/5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{v.title}</p>
                    <p className="text-xs text-white/30">{v.downloadCount?.toLocaleString()} downloads · {v.viewCount?.toLocaleString()} views</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
