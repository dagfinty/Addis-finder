
import React, { useState } from "react";
import { BusinessPhoto } from "../types/business";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Image, X, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PhotoGalleryProps {
  photos: BusinessPhoto[];
  className?: string;
  onAddPhoto?: () => void;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, className, onAddPhoto }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<BusinessPhoto | null>(null);
  
  if (!photos || photos.length === 0) {
    return (
      <div className={`flex flex-col gap-4 ${className}`}>
        <div className="flex items-center justify-center h-40 bg-muted rounded-md">
          <div className="flex flex-col items-center text-muted-foreground">
            <Image className="h-8 w-8 mb-2" />
            <p className="text-sm">No photos available</p>
          </div>
        </div>
        
        {onAddPhoto && (
          <Button 
            onClick={onAddPhoto}
            className="w-full bg-ethiopia-primary hover:bg-ethiopia-secondary"
          >
            Add Photos
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {photos.slice(0, 6).map((photo) => (
          <div 
            key={photo.id}
            className="relative cursor-pointer overflow-hidden rounded-md"
            onClick={() => setSelectedPhoto(photo)}
          >
            <AspectRatio ratio={1/1} className="bg-muted">
              <img 
                src={photo.url} 
                alt={photo.caption || "Business photo"} 
                className="object-cover w-full h-full hover:scale-105 transition-transform"
              />
              
              {photo.uploadedBy === "user" && (
                <div className="absolute top-2 left-2">
                  <Badge variant="secondary" className="flex items-center gap-1 bg-black/50 text-white">
                    <User className="h-3 w-3" />
                    <span className="text-xs">User</span>
                  </Badge>
                </div>
              )}
            </AspectRatio>
          </div>
        ))}
        
        {photos.length > 6 && (
          <div 
            className="relative cursor-pointer overflow-hidden rounded-md bg-black/50 flex items-center justify-center"
            onClick={() => {}}
          >
            <AspectRatio ratio={1/1}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-medium">+{photos.length - 6} more</span>
              </div>
              <img 
                src={photos[6].url} 
                alt="More photos" 
                className="object-cover w-full h-full opacity-50"
              />
            </AspectRatio>
          </div>
        )}
      </div>

      {onAddPhoto && (
        <Button 
          onClick={onAddPhoto}
          className="w-full mt-4 bg-ethiopia-primary hover:bg-ethiopia-secondary"
        >
          Add Photos
        </Button>
      )}

      <Dialog open={!!selectedPhoto} onOpenChange={(open) => !open && setSelectedPhoto(null)}>
        <DialogContent className="max-w-3xl p-0 bg-transparent border-none">
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-2 right-2 bg-black/30 text-white rounded-full"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="h-4 w-4" />
            </Button>
            <img 
              src={selectedPhoto?.url} 
              alt={selectedPhoto?.caption || "Photo"} 
              className="w-full h-auto max-h-[80vh] object-contain rounded-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2">
              <div className="flex items-center justify-between">
                <p className="text-sm">{selectedPhoto?.caption || "Photo"}</p>
                {selectedPhoto?.uploadedBy === "user" && (
                  <Badge variant="secondary" className="flex items-center gap-1 bg-white/20">
                    <User className="h-3 w-3" />
                    <span className="text-xs">Added by user</span>
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PhotoGallery;
