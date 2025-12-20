import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CyberBackground } from "@/components/CyberBackground";
import { VerisLogo } from "@/components/VerisLogo";
import { GlassPanel } from "@/components/GlassPanel";
import { Info, Eye, EyeOff, X } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden p-4">
      <CyberBackground showGrid showOrbs />

      {/* Logo - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <button onClick={() => navigate("/")} className="hover:opacity-80 transition-opacity">
          <VerisLogo size="sm" />
        </button>
      </div>

      {/* About Button - Bottom Left */}
      <div className="absolute left-6 bottom-6 z-20">
        <Button
          variant="neon"
          onClick={() => setShowAbout(true)}
          className="gap-2"
        >
          <Info className="w-4 h-4" />
          About
        </Button>
      </div>

      {/* Login Form - Center Right */}
      <div className="relative z-10 w-full max-w-md ml-auto mr-8 lg:mr-24 animate-fade-in">
        <GlassPanel className="p-8" neonBorder>
          <h2 className="text-2xl font-orbitron font-bold text-center mb-8 text-glow">
            Access VERIS AI
          </h2>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Email / Username
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 bg-muted/50 border border-border/50 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground transition-all"
                placeholder="Enter your email"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 px-4 pr-12 bg-muted/50 border border-border/50 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground transition-all"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-primary hover:text-primary/80 hover:underline transition-all"
              >
                Forgot password?
              </button>
            </div>

            {/* Login Button */}
            <Button type="submit" variant="hero" className="w-full">
              Login
            </Button>
          </form>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/signup")}
              className="text-primary hover:underline font-medium"
            >
              Sign Up
            </button>
          </p>
        </GlassPanel>
      </div>

      {/* About Modal */}
      {showAbout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
          <GlassPanel className="max-w-lg relative" neonBorder>
            <button
              onClick={() => setShowAbout(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-xl font-orbitron font-bold text-primary mb-4">
              About VERIS AI
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              VERIS AI is an automated tax compliance assistant that helps MSMEs stay 
              continuously compliant with evolving direct and indirect tax laws. It 
              analyzes transactions, verifies GST/IT rules, validates invoices, and 
              detects risks in real time.
            </p>
            <div className="mt-6 pt-4 border-t border-border/50">
              <div className="flex items-center gap-2 text-sm text-primary">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>AI-Powered Compliance Engine Active</span>
              </div>
            </div>
          </GlassPanel>
        </div>
      )}
    </div>
  );
};

export default Login;
