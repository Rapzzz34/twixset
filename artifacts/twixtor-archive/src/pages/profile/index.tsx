import { useAuth } from "@/contexts/AuthContext";
import { Navbar } from "@/components/layout/Navbar";
import { Link, useLocation } from "wouter";
import ProfileCard from "@/components/ProfileCard";
import FallingText from "@/components/FallingText";

const TEAM_PROFILES = [
  {
    name: "Soo Hyun",
    title: "Drama Editor",
    handle: "soohyun",
    avatarUrl: "/avatars/avatar1_nobg.png",
    status: "Online",
    innerGradient: "linear-gradient(145deg, rgba(8,8,18,0.96) 0%, rgba(15,15,30,0.90) 100%)",
    behindGlowColor: "rgba(200, 220, 255, 0.25)",
  },
  {
    name: "Ji Yeon",
    title: "Content Curator",
    handle: "jiyeon",
    avatarUrl: "/avatars/avatar2_nobg.png",
    status: "Online",
    innerGradient: "linear-gradient(145deg, rgba(8,8,18,0.96) 0%, rgba(12,12,24,0.92) 100%)",
    behindGlowColor: "rgba(220, 200, 255, 0.25)",
  },
  {
    name: "Kang Min",
    title: "Clip Uploader",
    handle: "kangmin",
    avatarUrl: "/avatars/avatar3_nobg.png",
    status: "Offline",
    innerGradient: "linear-gradient(145deg, rgba(6,6,16,0.97) 0%, rgba(14,14,28,0.90) 100%)",
    behindGlowColor: "rgba(180, 200, 255, 0.2)",
  },
  {
    name: "Yoo Joon",
    title: "Archive Manager",
    handle: "yoojoon",
    avatarUrl: "/avatars/avatar4_nobg.png",
    status: "Online",
    innerGradient: "linear-gradient(145deg, rgba(8,8,18,0.96) 0%, rgba(16,16,30,0.88) 100%)",
    behindGlowColor: "rgba(200, 210, 255, 0.22)",
  },
];

export default function Profile() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  if (!user) {
    setLocation("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 md:pb-0">
      <Navbar />
      <main className="container mx-auto px-4 md:px-6 py-8 max-w-5xl">

        {/* User profile header */}
        <div className="glass-panel p-8 rounded-2xl border-white/10 mb-10 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/[0.03] rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/[0.02] rounded-full blur-[100px]" />
          </div>

          <div className="w-28 h-28 rounded-full glass-panel-strong border border-white/15 flex items-center justify-center text-4xl font-bold text-white relative z-10 shadow-[0_0_30px_rgba(255,255,255,0.06)]">
            {user.username.charAt(0).toUpperCase()}
          </div>

          <div className="text-center md:text-left relative z-10 flex-1">
            <h1 className="text-3xl font-bold text-white mb-2 neon-text-purple">{user.username}</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/60 border border-white/8">
                Joined {new Date(user.createdAt).toLocaleDateString("id-ID")}
              </span>
              {user.verified && (
                <span className="px-3 py-1 rounded-full bg-white/8 text-white/90 text-xs border border-white/15 shadow-[0_0_12px_rgba(255,255,255,0.08)]">
                  ✓ Verified
                </span>
              )}
              {user.role === "admin" && (
                <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs border border-white/20 shadow-[0_0_16px_rgba(255,255,255,0.12)] font-semibold tracking-wide">
                  ADMIN
                </span>
              )}
            </div>

            <div className="flex justify-center md:justify-start gap-8 mt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-white neon-text-blue">{(user as any).totalDownloads || 0}</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Downloads</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white neon-text-blue">{(user as any).totalFavorites || 0}</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Favorites</p>
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="relative z-10 px-5 py-2.5 rounded-xl glass-panel border border-white/10 text-white/60 text-sm hover:text-white hover:border-white/25 transition-all"
          >
            Logout
          </button>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
          {[
            { href: "/favorites", label: "Favorites", desc: "Videos you liked" },
            { href: "/bookmarks", label: "Bookmarks", desc: "Saved for later" },
            { href: "/history", label: "History", desc: "Previously downloaded" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="glass-panel p-6 rounded-xl border-white/5 hover:border-white/20 transition-all group hover:shadow-[0_0_24px_rgba(255,255,255,0.04)]"
            >
              <h3 className="text-base font-semibold text-white mb-1 group-hover:neon-text-blue transition-colors">{item.label}</h3>
              <p className="text-sm text-white/40">{item.desc}</p>
            </Link>
          ))}
        </div>

        {/* Team ProfileCards */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white/80 tracking-widest uppercase text-center mb-2">
            Tim
          </h2>

          {/* FallingText intro */}
          <div style={{ height: "120px" }} className="mb-8">
            <FallingText
              text="Para pengelola Twixtor Archive — drama clips slow motion edits curated with love"
              highlightWords={["Twixtor", "Archive", "drama", "clips", "love"]}
              highlightClass="highlighted"
              trigger="scroll"
              backgroundColor="transparent"
              wireframes={false}
              gravity={0.6}
              fontSize="0.9rem"
              mouseConstraintStiffness={0.9}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {TEAM_PROFILES.map((profile) => (
              <ProfileCard
                key={profile.handle}
                name={profile.name}
                title={profile.title}
                handle={profile.handle}
                avatarUrl={profile.avatarUrl}
                status={profile.status}
                innerGradient={profile.innerGradient}
                behindGlowColor={profile.behindGlowColor}
                behindGlowEnabled
                enableTilt
                showUserInfo
                contactText="Follow"
              />
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
