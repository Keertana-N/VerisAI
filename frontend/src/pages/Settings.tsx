import { useNavigate } from "react-router-dom";
import { GlassPanel } from "@/components/GlassPanel";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft,
  User,
  Bell,
  Shield,
  Palette,
  HelpCircle,
  LogOut
} from "lucide-react";

const Settings = () => {
  const navigate = useNavigate();

  const settingsSections = [
    {
      id: "profile",
      title: "Profile Settings",
      description: "Update your company and user information",
      icon: User,
    },
    {
      id: "notifications",
      title: "Notifications",
      description: "Configure alert preferences and email settings",
      icon: Bell,
    },
    {
      id: "security",
      title: "Security",
      description: "Password, two-factor authentication, and sessions",
      icon: Shield,
    },
    {
      id: "appearance",
      title: "Appearance",
      description: "Customize the interface theme and layout",
      icon: Palette,
    },
    {
      id: "help",
      title: "Help & Support",
      description: "Documentation, FAQs, and contact support",
      icon: HelpCircle,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => navigate("/dashboard")}
          className="shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-orbitron font-bold">
            <span className="text-primary text-glow">Settings</span>
          </h1>
          <p className="text-muted-foreground">
            Manage your account and preferences
          </p>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingsSections.map((section, index) => (
          <GlassPanel 
            key={section.id}
            hover3d
            className="cursor-pointer group animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-muted/50 text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary transition-all">
                <section.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold group-hover:text-primary transition-colors">
                  {section.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {section.description}
                </p>
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* Logout Section */}
      <GlassPanel className="border-destructive/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-destructive/10 text-destructive">
              <LogOut className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-destructive">Sign Out</h3>
              <p className="text-sm text-muted-foreground">
                End your current session
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={() => navigate("/")}
            className="border-destructive/50 text-destructive hover:bg-destructive/10"
          >
            Sign Out
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
};

export default Settings;
