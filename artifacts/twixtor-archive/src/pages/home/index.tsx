import { useGetHome } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { VideoCard } from "@/components/video/VideoCard";
import { Link, useLocation } from "wouter";
import { Film, Users, Play } from "lucide-react";
import Folder from "@/components/Folder";
import FlyingPosters from "@/components/FlyingPosters";

const CATEGORIES = [
  { key: "kdrama", label: "K-Drama", color: "#a855f7" },
  { key: "cdrama", label: "C-Drama", color: "#ec4899" },
  { key: "anime",  label: "Anime",   color: "#3b82f6" },
  { key: "indo",   label: "Indo",    color: "#22c55e" },
  { key: "series", label: "Series",  color: "#f59e0b" },
  { key: "film_barat", label: "Film Barat", color: "#6366f1" },
];

export default function Home() {
  const { data, isLoading } = useGetHome();
  const [, setLocation] = useLocation();

  const posterUrls = (data?.featuredDramas ?? [])
    .map((d: any) => d.posterUrl)
    .filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 md:pb-0">
      <Navbar />
      <main className="container mx-auto px-4 md:px-6 py-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">
            Twixtor <span className="text-primary neon-glow-purple">Archive</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            KDrama twixtor clips, slow motion edits, and solo artist videos — all in one place
          </p>

          {/* Stats */}
          {data?.stats && (
            <div className="flex justify-center gap-8 mt-8">
              <div className="text-center">
                <div className="flex items-center gap-2 justify-center text-primary">
                  <Film className="h-4 w-4" />
                  <span className="text-2xl font-bold">{data.stats.totalDramas}</span>
                </div>
                <p className="text-white/30 text-xs mt-1">Dramas</p>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2 justify-center text-primary">
                  <Users className="h-4 w-4" />
                  <span className="text-2xl font-bold">{data.stats.totalActors}</span>
                </div>
                <p className="text-white/30 text-xs mt-1">Actors</p>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2 justify-center text-primary">
                  <Play className="h-4 w-4" />
                  <span className="text-2xl font-bold">{data.stats.totalVideos}</span>
                </div>
                <p className="text-white/30 text-xs mt-1">Clips</p>
              </div>
            </div>
          )}
        </div>

        {/* Flying Drama Posters — shown when ≥3 poster images are available */}
        {posterUrls.length >= 3 && (
          <section className="mb-14">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-white">Drama Collection</h2>
              <Link href="/dramas" className="text-sm text-primary hover:text-primary/80 transition-colors">Lihat semua →</Link>
            </div>
            <div
              className="glass-panel border border-white/10 rounded-2xl overflow-hidden"
              style={{ height: "460px" }}
            >
              <FlyingPosters
                items={posterUrls}
                planeWidth={200}
                planeHeight={280}
                distortion={3}
                scrollEase={0.025}
                cameraFov={45}
                cameraZ={20}
              />
            </div>
            <p className="text-center text-xs text-white/20 mt-2">Scroll / drag untuk menjelajahi poster</p>
          </section>
        )}

        {/* Browse by Category - Folder section */}
        <section className="mb-14">
          <h2 className="text-xl font-semibold text-white mb-8">Browse by Category</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setLocation(`/dramas?category=${cat.key}`)}
                className="flex flex-col items-center gap-3 group"
              >
                <div className="flex items-center justify-center" style={{ height: 110 }}>
                  <Folder color={cat.color} size={1.1} />
                </div>
                <span className="text-xs font-semibold text-white/70 group-hover:text-white transition-colors">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Dramas — only when no FlyingPosters (not enough posters) */}
        {posterUrls.length < 3 && (data?.featuredDramas?.length ?? 0) > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Featured Dramas</h2>
              <Link href="/dramas" className="text-sm text-primary hover:text-primary/80 transition-colors">See all →</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {data!.featuredDramas!.map((drama) => (
                <Link
                  key={drama.id}
                  href={`/dramas/${drama.id}`}
                  className="group aspect-[2/3] relative rounded-xl overflow-hidden glass-panel border-white/5 hover:border-primary/50 transition-all"
                >
                  {drama.posterUrl ? (
                    <img
                      src={drama.posterUrl}
                      alt={drama.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-white/5 flex items-center justify-center">
                      <Film className="h-8 w-8 text-white/10" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex items-end p-3">
                    <span className="text-sm font-semibold text-white line-clamp-2">{drama.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Recent Clips */}
        {(data?.recentVideos?.length ?? 0) > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Recent Clips</h2>
              <Link href="/videos" className="text-sm text-primary hover:text-primary/80 transition-colors">See all →</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {data!.recentVideos!.map((video) => (
                <VideoCard key={video.id} video={video as any} />
              ))}
            </div>
          </section>
        )}

        {/* Popular Clips */}
        {(data?.popularVideos?.length ?? 0) > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Popular Clips</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {data!.popularVideos!.map((video) => (
                <VideoCard key={video.id} video={video as any} />
              ))}
            </div>
          </section>
        )}

        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="aspect-[9/16] rounded-xl bg-white/5 animate-pulse" />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
