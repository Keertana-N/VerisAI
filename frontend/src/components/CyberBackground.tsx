import { cn } from "@/lib/utils";

interface CyberBackgroundProps {
  className?: string;
  showGrid?: boolean;
  showOrbs?: boolean;
}

export function CyberBackground({ className, showGrid = true, showOrbs = true }: CyberBackgroundProps) {
  return (
    <div className={cn("fixed inset-0 -z-10 overflow-hidden", className)}>
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-card via-background to-background" />
      
      {/* Grid overlay */}
      {showGrid && (
        <div className="absolute inset-0 cyber-grid opacity-30" />
      )}
      
      {/* Floating orbs */}
      {showOrbs && (
        <>
          <div 
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
            style={{ background: "hsl(var(--primary))" }}
          />
          <div 
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[100px] opacity-15"
            style={{ background: "hsl(var(--accent))" }}
          />
          <div 
            className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full blur-[80px] opacity-10 animate-float"
            style={{ background: "hsl(var(--primary))" }}
          />
        </>
      )}
      
      {/* Scan lines */}
      <div className="absolute inset-0 scan-lines pointer-events-none" />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/80" />
    </div>
  );
}
