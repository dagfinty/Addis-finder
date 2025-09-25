
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import { type CrowdSize } from "../types/business";

interface CrowdSizeIndicatorProps {
  sizes: CrowdSize[];
  className?: string;
  compact?: boolean;
}

const getCrowdSizeColor = (size: CrowdSize): string => {
  switch (size) {
    case "solo":
      return "bg-blue-50 text-blue-700 border-blue-100";
    case "couples":
      return "bg-pink-50 text-pink-700 border-pink-100";
    case "small-groups":
      return "bg-green-50 text-green-700 border-green-100";
    case "large-groups":
      return "bg-amber-50 text-amber-700 border-amber-100";
    case "any":
      return "bg-purple-50 text-purple-700 border-purple-100";
    default:
      return "bg-slate-100 text-slate-800 border-slate-200";
  }
};

const CrowdSizeIndicator: React.FC<CrowdSizeIndicatorProps> = ({ sizes, className, compact = false }) => {
  if (!sizes || sizes.length === 0) return null;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Users className="h-4 w-4 text-ethiopia-primary" />
      <div className="flex flex-wrap gap-1">
        {sizes.map((size) => (
          <Badge 
            key={size} 
            variant="outline" 
            className={`text-xs ${getCrowdSizeColor(size)} transition-transform hover:scale-105 badge-transition ${compact ? 'py-0 px-2' : ''}`}
          >
            {size.replace("-", " ")}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default CrowdSizeIndicator;
