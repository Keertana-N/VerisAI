import { useNavigate } from "react-router-dom";
import { GlassPanel } from "@/components/GlassPanel";
import { 
  TrendingUp, 
  FileCheck, 
  AlertTriangle, 
  Activity,
  Calculator,
  Receipt,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const DashboardHome = () => {
  const navigate = useNavigate();

  const stats = [
    { label: "Compliance Score", value: "87%", icon: TrendingUp, color: "text-green-400" },
    { label: "Documents Verified", value: "124", icon: FileCheck, color: "text-primary" },
    { label: "Pending Alerts", value: "3", icon: AlertTriangle, color: "text-yellow-400" },
    { label: "Active Monitors", value: "12", icon: Activity, color: "text-accent" },
  ];

  const quickActions = [
    {
      title: "Direct Taxes",
      description: "Income tax, TDS, salary compliance",
      icon: Calculator,
      path: "/direct-taxes",
    },
    {
      title: "Indirect Taxes",
      description: "GST, invoice validation, ITC matching",
      icon: Receipt,
      path: "/indirect-taxes",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-orbitron font-bold mb-2">
          Welcome to <span className="text-primary text-glow">VERIS AI</span>
        </h1>
        <p className="text-muted-foreground">
          Your AI-powered tax compliance dashboard
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <GlassPanel 
            key={stat.label} 
            hover3d 
            className="animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className={`text-3xl font-orbitron font-bold ${stat.color}`}>
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-muted/50 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-orbitron font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action, index) => (
            <GlassPanel 
              key={action.title} 
              hover3d 
              neonBorder
              className="cursor-pointer group animate-fade-in"
              style={{ animationDelay: `${0.4 + index * 0.1}s` } as React.CSSProperties}
            >
              <div 
                className="flex items-center gap-4"
                onClick={() => navigate(action.path)}
              >
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-all">
                  <action.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-orbitron font-semibold text-lg group-hover:text-primary transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-orbitron font-semibold mb-4">Recent Activity</h2>
        <GlassPanel>
          <div className="space-y-4">
            {[
              { action: "GST Invoice Validated", time: "2 min ago", status: "success" },
              { action: "TDS Calculation Complete", time: "15 min ago", status: "success" },
              { action: "Compliance Alert Triggered", time: "1 hour ago", status: "warning" },
              { action: "Monthly Report Generated", time: "3 hours ago", status: "success" },
            ].map((item, index) => (
              <div 
                key={index}
                className="flex items-center justify-between py-3 border-b border-border/30 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    item.status === "success" ? "bg-green-500" : "bg-yellow-500"
                  }`} />
                  <span className="text-sm">{item.action}</span>
                </div>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};

export default DashboardHome;
