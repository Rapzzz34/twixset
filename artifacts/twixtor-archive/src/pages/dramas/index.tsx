import { useListDramas } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "wouter";

export default function Dramas() {
  const { data, isLoading } = useListDramas({ limit: 24 });

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 md:pb-0">
      <Navbar />
      <main className="container mx-auto px-4 md:px-6 py-8">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-8">Dramas</h1>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="aspect-[2/3] rounded-xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {data?.dramas.map((drama) => (
              <Link key={drama.id} href={`/dramas/${drama.id}`} className="group relative aspect-[2/3] overflow-hidden rounded-xl glass-panel block border-white/5 hover:border-primary/50 transition-all hover:neon-glow-purple duration-300">
                {drama.posterUrl ? (
                  <img src={drama.posterUrl} alt={drama.name} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                ) : (
                  <div className="absolute inset-0 bg-black/60" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-bold text-base text-white line-clamp-2 leading-tight">{drama.name}</h3>
                  <p className="text-xs text-white/60 mt-1 capitalize">{drama.category.replace('_', ' ')}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
