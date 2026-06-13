import { Video } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Heart, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Link href={`/videos/${video.id}`} className="group relative aspect-[9/16] overflow-hidden rounded-xl glass-panel block border-white/5 hover:border-primary/50 transition-all hover:neon-glow-purple duration-300">
      {video.thumbnailUrl ? (
        <img src={video.thumbnailUrl} alt={video.title} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
      ) : (
        <div className="absolute inset-0 bg-black/60" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      
      <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-black/40 hover:bg-black/80 text-white hover:text-primary">
          <Heart className="h-4 w-4" fill={video.isFavorited ? "currentColor" : "none"} />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-black/40 hover:bg-black/80 text-white hover:text-primary">
          <Bookmark className="h-4 w-4" fill={video.isBookmarked ? "currentColor" : "none"} />
        </Button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-3">
        <div className="flex gap-1 mb-1">
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded text-white ${video.type === 'slomo' ? 'bg-primary/80 neon-glow-purple' : 'bg-secondary/80 neon-glow-blue'}`}>
            {video.type === 'slomo' ? 'SLOMO' : 'NORMAL'}
          </span>
        </div>
        <h3 className="font-medium text-sm text-white line-clamp-2 leading-tight">{video.title}</h3>
        <div className="flex justify-between items-end mt-1">
          <p className="text-xs text-white/60 line-clamp-1">{video.dramaName || video.actorName}</p>
          <span className="text-[10px] text-white/40">{video.viewCount} views</span>
        </div>
      </div>
    </Link>
  );
}
