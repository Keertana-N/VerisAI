import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CyberBackground } from "@/components/CyberBackground";
import { VerisLogo } from "@/components/VerisLogo";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <CyberBackground showGrid showOrbs />
      
      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-12 px-4">
        {/* Logo with 3D animation */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <VerisLogo size="xl" animated />
        </div>

        {/* Tagline */}
        <p 
          className="text-lg md:text-xl text-muted-foreground text-center max-w-md opacity-0 animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          Automated Tax Compliance for MSMEs
        </p>

        {/* Buttons */}
        <div 
          className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.9s" }}
        >
          <Button 
            variant="hero" 
            size="xl"
            onClick={() => navigate("/login")}
            className="min-w-[180px]"
          >
            Login
          </Button>
          <Button 
            variant="neon" 
            size="xl"
            onClick={() => navigate("/signup")}
            className="min-w-[180px]"
          >
            Sign Up
          </Button>
        </div>

        {/* Decorative elements */}
        <div 
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-96 h-1 opacity-0 animate-fade-in"
          style={{ 
            animationDelay: "1.2s",
            background: "linear-gradient(90deg, transparent, hsl(var(--primary)), transparent)"
          }}
        />
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/50 animate-float"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + i}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Index;
