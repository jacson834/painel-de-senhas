import { Card } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import videoPlaceholder from "@/assets/video-placeholder.jpg";

interface VideoPlayerProps {
  videoSrc?: string;
}

export function VideoPlayer({ videoSrc }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // Placeholder for when no video is available
  const PlaceholderVideo = () => (
    <div 
      className="w-full h-full bg-cover bg-center bg-no-repeat flex items-center justify-center relative"
      style={{ backgroundImage: `url(${videoPlaceholder})` }}
    >
      <div className="absolute inset-0 bg-gradient-display/80" />
      <div className="text-center text-display-text relative z-10">
        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
          <Play className="w-12 h-12 text-primary-glow" />
        </div>
        <h3 className="text-2xl font-semibold mb-2">Área de Vídeos</h3>
        <p className="text-display-text/70">
          Vídeos informativos serão exibidos aqui
        </p>
      </div>
    </div>
  );

  return (
    <Card className="bg-card shadow-card-custom">
      <AspectRatio ratio={16 / 9}>
        <div className="relative h-full">
          {videoSrc ? (
            <video
              className="w-full h-full object-cover rounded-lg"
              src={videoSrc}
              autoPlay
              loop
              muted={isMuted}
              playsInline
            />
          ) : (
            <PlaceholderVideo />
          )}
          
          {/* Video Controls */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-black/50 rounded-lg p-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white hover:bg-white/20"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMuted(!isMuted)}
              className="text-white hover:bg-white/20"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </AspectRatio>
    </Card>
  );
}