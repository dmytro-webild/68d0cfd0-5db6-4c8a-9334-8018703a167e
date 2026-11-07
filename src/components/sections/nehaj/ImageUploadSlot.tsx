import { Camera } from "lucide-react";

interface ImageUploadSlotProps {
  label: string;
  aspectRatio?: string;
  className?: string;
}

export default function ImageUploadSlot({
  label,
  aspectRatio = "aspect-[16/10]",
  className = "",
}: ImageUploadSlotProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed border-accent/40 bg-card/70 rounded-xl text-center group hover:border-accent transition-colors ${aspectRatio} ${className}`}
    >
      <div className="size-12 rounded-full bg-accent/15 flex items-center justify-center text-accent mb-3 group-hover:scale-105 transition-transform">
        <Camera className="w-6 h-6" />
      </div>
      <span className="text-2xs font-bold tracking-wider text-accent uppercase mb-1">
        Image Upload Slot
      </span>
      <p className="text-sm font-mono font-medium text-foreground px-3 py-1 bg-background/90 rounded border border-accent/30 max-w-full truncate">
        {label}
      </p>
      <p className="text-xs text-foreground/70 mt-2">
        Owner photo placeholder
      </p>
    </div>
  );
}
