import { cn } from "@/lib/utils";
import { ReactNode, CSSProperties } from "react";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  hover3d?: boolean;
  neonBorder?: boolean;
  style?: CSSProperties;
}

export function GlassPanel({ children, className, hover3d = false, neonBorder = false, style }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "glass-panel p-6",
        hover3d && "hover-3d cursor-pointer",
        neonBorder && "border-primary/30 hover:border-primary/60",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
