
import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Upload, X } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { Business } from "@/types/business";

interface AddPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPhoto: (photoData: any) => void;
  business: Business | null;
}

const AddPhotoModal: React.FC<AddPhotoModalProps> = ({
  isOpen,
  onClose,
  onAddPhoto,
  business
}) => {
  const isMobile = useIsMobile();
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoPreviewUrls, setPhotoPreviewUrls] = useState<string[]>([]);
  const [captions, setCaptions] = useState<string[]>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (fileList) {
      const newFiles = Array.from(fileList);
      setPhotos([...photos, ...newFiles]);
      
      // Create preview URLs
      const newPreviewUrls = newFiles.map(file => URL.createObjectURL(file));
      setPhotoPreviewUrls([...photoPreviewUrls, ...newPreviewUrls]);
      
      // Initialize captions
      setCaptions([...captions, ...newFiles.map(() => '')]);
    }
  };

  const removePhoto = (index: number) => {
    // Remove from photos array
    const newPhotos = [...photos];
    newPhotos.splice(index, 1);
    setPhotos(newPhotos);

    // Revoke URL to prevent memory leaks
    URL.revokeObjectURL(photoPreviewUrls[index]);
    
    // Remove from preview URLs
    const newPreviewUrls = [...photoPreviewUrls];
    newPreviewUrls.splice(index, 1);
    setPhotoPreviewUrls(newPreviewUrls);
    
    // Remove caption
    const newCaptions = [...captions];
    newCaptions.splice(index, 1);
    setCaptions(newCaptions);
  };

  const updateCaption = (index: number, caption: string) => {
    const newCaptions = [...captions];
    newCaptions[index] = caption;
    setCaptions(newCaptions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!business) {
      toast({
        title: "Error",
        description: "No business selected",
        variant: "destructive",
      });
      return;
    }

    if (photos.length === 0) {
      toast({
        title: "No photos",
        description: "Please add at least one photo",
        variant: "destructive",
      });
      return;
    }

    // Create photo data
    const photoData = photoPreviewUrls.map((url, idx) => ({
      id: `photo-${Date.now()}-${idx}`,
      url: url,
      caption: captions[idx] || `Photo of ${business.name}`,
      uploadedBy: "user",
      uploadDate: new Date().toISOString(),
    }));

    // Submit the data
    onAddPhoto(photoData);
    
    // Show success message
    toast({
      title: "Photos added successfully",
      description: `Your photos of ${business.name} have been added.`,
    });
    
    // Clear form and close modal
    resetForm();
    onClose();
  };

  const resetForm = () => {
    // Revoke all URLs to prevent memory leaks
    photoPreviewUrls.forEach(url => URL.revokeObjectURL(url));
    
    setPhotos([]);
    setPhotoPreviewUrls([]);
    setCaptions([]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`${isMobile ? 'max-w-[95vw]' : 'max-w-2xl'}`}>
        <DialogHeader>
          <DialogTitle className="flex items-center text-ethiopia-primary">
            <Camera className="mr-2 h-5 w-5 text-ethiopia-primary" />
            Add Photos{business ? ` of ${business.name}` : ''}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-4">
            <Label>Upload Photos</Label>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {photoPreviewUrls.map((url, index) => (
                <div key={index} className="space-y-2">
                  <div className="relative h-40 bg-muted rounded-md overflow-hidden">
                    <img src={url} alt="Preview" className="w-full h-full object-cover" />
                    <Button
                      type="button"
                      size="icon"
                      variant="destructive"
                      className="absolute top-2 right-2 h-6 w-6"
                      onClick={() => removePhoto(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <Input
                    placeholder="Add a caption (optional)"
                    value={captions[index] || ''}
                    onChange={(e) => updateCaption(index, e.target.value)}
                  />
                </div>
              ))}
              
              {photos.length < 5 && (
                <div className="flex items-center justify-center h-40 bg-muted rounded-md border-2 border-dashed border-muted-foreground/50 cursor-pointer">
                  <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                    <Upload className="h-8 w-8 mb-2 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Click to upload</span>
                    <span className="text-xs text-muted-foreground mt-1">JPG, PNG, GIF up to 5MB</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      multiple
                      onChange={handlePhotoUpload} 
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
          
          <DialogFooter className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-ethiopia-primary hover:bg-ethiopia-primary/90">
              Upload Photos
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddPhotoModal;
