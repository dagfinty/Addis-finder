
import React from "react";
import { Badge } from "@/components/ui/badge";
import { type VibeTag } from "../types/business";

interface VibeTagsProps {
  tags: VibeTag[];
  className?: string;
  compact?: boolean;
}

const getVibeColor = (tag: VibeTag): string => {
  switch (tag) {
    case "romantic":
      return "bg-pink-100 text-pink-800 border-pink-200";
    case "family-friendly":
      return "bg-green-100 text-green-800 border-green-200";
    case "energetic":
      return "bg-orange-100 text-orange-800 border-orange-200";
    case "quiet":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "trendy":
      return "bg-purple-100 text-purple-800 border-purple-200";
    case "traditional":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "artistic":
      return "bg-indigo-100 text-indigo-800 border-indigo-200";
    case "outdoor":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "cozy":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const VibeTags: React.FC<VibeTagsProps> = ({ tags, className, compact = false }) => {
  if (!tags || tags.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-1 ${className}`}>
      {tags.map((tag) => (
        <Badge 
          key={tag} 
          variant="outline" 
          className={`${getVibeColor(tag)} text-xs transition-transform hover:scale-105 badge-transition ${compact ? 'py-0 px-2' : ''}`}
        >
          {tag.replace("-", " ")}
        </Badge>
      ))}
    </div>
  );
};

export default VibeTags;
