import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ComplianceGaugeProps {
  score: number;
  className?: string;
}

export function ComplianceGauge({ score, className }: ComplianceGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  const getScoreColor = () => {
    if (animatedScore >= 80) return "text-green-400";
    if (animatedScore >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getGradient = () => {
    if (animatedScore >= 80) return "from-green-500 to-green-400";
    if (animatedScore >= 60) return "from-yellow-500 to-yellow-400";
    return "from-red-500 to-red-400";
  };

  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className={cn("relative w-64 h-64", className)}>
      {/* Background glow */}
      <div 
        className={cn(
          "absolute inset-0 rounded-full blur-xl opacity-30",
          `bg-gradient-to-br ${getGradient()}`
        )}
      />
      
      {/* SVG Gauge */}
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="12"
          strokeLinecap="round"
        />
        
        {/* Progress circle */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-300 ease-out"
          style={{
            filter: "drop-shadow(0 0 10px currentColor)",
          }}
        />
        
        {/* Gradient definition */}
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
        </defs>
      </svg>

      {/* Score display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("text-5xl font-orbitron font-black", getScoreColor())}>
          {animatedScore}
        </span>
        <span className="text-sm text-muted-foreground font-orbitron mt-1">
          COMPLIANCE SCORE
        </span>
      </div>
    </div>
  );
}
