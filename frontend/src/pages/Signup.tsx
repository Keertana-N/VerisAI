import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CyberBackground } from "@/components/CyberBackground";
import { VerisLogo } from "@/components/VerisLogo";
import { GlassPanel } from "@/components/GlassPanel";
import { Eye, EyeOff } from "lucide-react";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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

      {/* Signup Form */}
      <div className="relative z-10 w-full max-w-md animate-fade-in">
        <GlassPanel className="p-8" neonBorder>
          <h2 className="text-2xl font-orbitron font-bold text-center mb-2 text-glow">
            Create Account
          </h2>
          <p className="text-center text-muted-foreground text-sm mb-8">
            Start your tax compliance journey
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Company Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full h-12 px-4 bg-muted/50 border border-border/50 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground transition-all"
                placeholder="Your company name"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full h-12 px-4 bg-muted/50 border border-border/50 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground transition-all"
                placeholder="your@email.com"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full h-12 px-4 pr-12 bg-muted/50 border border-border/50 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground transition-all"
                  placeholder="Create a strong password"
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

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full h-12 px-4 bg-muted/50 border border-border/50 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground transition-all"
                placeholder="Confirm your password"
              />
            </div>

            {/* Submit */}
            <Button type="submit" variant="hero" className="w-full mt-2">
              Create Account
            </Button>
          </form>

          {/* Login Link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-primary hover:underline font-medium"
            >
              Login
            </button>
          </p>
        </GlassPanel>
      </div>
    </div>
  );
};

export default Signup;
