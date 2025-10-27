import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Play } from "lucide-react";

interface VideoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VideoModal = ({ open, onOpenChange }: VideoModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden" aria-describedby="video-description">
        <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20">
          {/* Video Container - Replace with actual video URL */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 p-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 backdrop-blur-sm border-2 border-primary/30 mb-4">
                <Play className="h-10 w-10 text-primary" />
              </div>
              <DialogHeader>
                <DialogTitle className="text-2xl md:text-3xl font-bold">
                  County AgriTech Story
                </DialogTitle>
              </DialogHeader>
              <p id="video-description" className="text-muted-foreground max-w-md mx-auto">
                Watch how we're transforming African agriculture through innovation, 
                sustainability, and community partnerships.
              </p>
              
              {/* Placeholder for actual video - Replace iframe src with your video URL */}
              <div className="mt-6">
                <iframe
                  className="w-full aspect-video rounded-lg shadow-lg"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="County AgriTech Story"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoModal;
