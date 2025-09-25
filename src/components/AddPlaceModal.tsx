
import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Upload, MapPin, DollarSign, X } from "lucide-react";
import { BusinessType, VibeTag, CrowdSize, Neighborhood } from "@/types/business";
import { businessTypes, neighborhoods } from "@/data/mockBusinesses";
import { toast } from "@/components/ui/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

interface AddPlaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPlace: (placeData: any) => void;
}

const AddPlaceModal: React.FC<AddPlaceModalProps> = ({
  isOpen,
  onClose,
  onAddPlace,
}) => {
  const isMobile = useIsMobile();
  const [name, setName] = useState("");
  const [type, setType] = useState<BusinessType | "">("");
  const [neighborhood, setNeighborhood] = useState<Neighborhood | "">("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [minSpend, setMinSpend] = useState<number>(0);
  const [maxSpend, setMaxSpend] = useState<number>(0);
  const [selectedVibeTags, setSelectedVibeTags] = useState<VibeTag[]>([]);
  const [selectedCrowdSizes, setSelectedCrowdSizes] = useState<CrowdSize[]>([]);
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoPreviewUrls, setPhotoPreviewUrls] = useState<string[]>([]);

  // Available options
  const availableVibeTags: VibeTag[] = [
    "romantic", "family-friendly", "energetic", "quiet", "trendy", 
    "traditional", "artistic", "outdoor", "cozy"
  ];
  
  const availableCrowdSizes: CrowdSize[] = [
    "solo", "couples", "small-groups", "large-groups", "any"
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (fileList) {
      const newFiles = Array.from(fileList);
      setPhotos([...photos, ...newFiles]);
      
      // Create preview URLs
      const newPreviewUrls = newFiles.map(file => URL.createObjectURL(file));
      setPhotoPreviewUrls([...photoPreviewUrls, ...newPreviewUrls]);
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
  };

  const toggleVibeTag = (tag: VibeTag) => {
    setSelectedVibeTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    );
  };

  const toggleCrowdSize = (size: CrowdSize) => {
    setSelectedCrowdSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size) 
        : [...prev, size]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Form validation
    if (!name || !type || !neighborhood || !address) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Create new place data
    const newPlace = {
      id: `place-${Date.now()}`, // Generate temporary ID
      name,
      type,
      neighborhood,
      address,
      description,
      coordinates: { lat: 9.0222 + Math.random() * 0.05, lng: 38.7468 + Math.random() * 0.05 }, // Random location in Addis
      marketingBudget: { min: minSpend, max: maxSpend },
      estimatedSpend: { min: minSpend, max: maxSpend },
      vibeTags: selectedVibeTags,
      crowdSizes: selectedCrowdSizes,
      photos: photoPreviewUrls.map((url, idx) => ({
        id: `photo-${Date.now()}-${idx}`,
        url: url,
        caption: `${name} - Photo ${idx + 1}`,
        uploadedBy: "user",
        uploadDate: new Date().toISOString(),
      })),
      hasWebsite: false,
    };

    // Submit the data
    onAddPlace(newPlace);
    
    // Show success message
    toast({
      title: "Place added successfully",
      description: "Your new hangout spot has been added to Discover.",
    });
    
    // Clear form and close modal
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setName("");
    setType("");
    setNeighborhood("");
    setAddress("");
    setDescription("");
    setMinSpend(0);
    setMaxSpend(0);
    setSelectedVibeTags([]);
    setSelectedCrowdSizes([]);
    setPhotos([]);
    
    // Revoke all URLs to prevent memory leaks
    photoPreviewUrls.forEach(url => URL.revokeObjectURL(url));
    setPhotoPreviewUrls([]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`${isMobile ? 'max-w-[95vw]' : 'max-w-3xl'} max-h-[90vh] overflow-y-auto`}>
        <DialogHeader>
          <DialogTitle className="flex items-center text-ethiopia-primary">
            <MapPin className="mr-2 h-5 w-5 text-ethiopia-primary" />
            Add New Hangout Spot
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input 
              id="name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Name of the place"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type *</Label>
              <Select 
                value={type} 
                onValueChange={(value) => setType(value as BusinessType)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {businessTypes.map((bType) => (
                    <SelectItem key={bType.value} value={bType.value}>
                      {bType.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="neighborhood">Neighborhood *</Label>
              <Select 
                value={neighborhood} 
                onValueChange={(value) => setNeighborhood(value as Neighborhood)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select neighborhood" />
                </SelectTrigger>
                <SelectContent>
                  {neighborhoods.map((nb) => (
                    <SelectItem key={nb.value} value={nb.value}>
                      {nb.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address">Address *</Label>
            <Input 
              id="address" 
              value={address} 
              onChange={(e) => setAddress(e.target.value)} 
              placeholder="Street address"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Describe this place..."
              className="min-h-[80px]"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="min-spend">Minimum Spend (ETB)</Label>
              <Input 
                id="min-spend" 
                type="number" 
                min="0"
                value={minSpend} 
                onChange={(e) => setMinSpend(Number(e.target.value))} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="max-spend">Maximum Spend (ETB)</Label>
              <Input 
                id="max-spend" 
                type="number" 
                min="0"
                value={maxSpend} 
                onChange={(e) => setMaxSpend(Number(e.target.value))} 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Vibe Tags</Label>
            <div className="flex flex-wrap gap-2">
              {availableVibeTags.map((tag) => (
                <Badge 
                  key={tag}
                  variant={selectedVibeTags.includes(tag) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleVibeTag(tag)}
                >
                  {tag.replace("-", " ")}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Suitable For</Label>
            <div className="flex flex-wrap gap-2">
              {availableCrowdSizes.map((size) => (
                <Badge 
                  key={size}
                  variant={selectedCrowdSizes.includes(size) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleCrowdSize(size)}
                >
                  {size.replace("-", " ")}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Photos</Label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {photoPreviewUrls.map((url, index) => (
                <div key={index} className="relative h-24 bg-muted rounded-md overflow-hidden">
                  <img src={url} alt="Preview" className="w-full h-full object-cover" />
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="absolute top-1 right-1 h-6 w-6"
                    onClick={() => removePhoto(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              
              <div className="flex items-center justify-center h-24 bg-muted rounded-md border-2 border-dashed border-muted-foreground/50 cursor-pointer">
                <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                  <Upload className="h-6 w-6 mb-2 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Add Photo</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    multiple
                    onChange={handlePhotoUpload} 
                  />
                </label>
              </div>
            </div>
          </div>
          
          <DialogFooter className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-ethiopia-primary hover:bg-ethiopia-primary/90">
              Add Place
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddPlaceModal;
