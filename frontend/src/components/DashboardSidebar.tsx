import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  ChevronDown, 
  ChevronRight, 
  Calculator, 
  Receipt, 
  Settings, 
  LogOut,
  FileText,
  TrendingUp
} from "lucide-react";
import { VerisLogo } from "./VerisLogo";
import { cn } from "@/lib/utils";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path?: string;
  children?: { label: string; path: string }[];
}

const menuItems: MenuItem[] = [
  {
    id: "direct",
    label: "Direct Taxes",
    icon: Calculator,
    path: "/direct-taxes",
  },
  {
    id: "indirect",
    label: "Indirect Taxes",
    icon: Receipt,
    path: "/indirect-taxes",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    path: "/settings",
  },
  {
    id: "logout",
    label: "Logout",
    icon: LogOut,
    path: "/",
  },
];

export function DashboardSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleItemClick = (item: MenuItem) => {
    if (item.children) {
      setExpanded(expanded === item.id ? null : item.id);
    } else if (item.path) {
      navigate(item.path);
    }
  };

  const isActive = (path?: string) => path && location.pathname === path;

  return (
    <div className="w-64 h-full glass-panel border-r border-primary/20 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border/50">
        <VerisLogo size="sm" />
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => handleItemClick(item)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
                "hover:bg-primary/10 hover:border-primary/30",
                "border border-transparent",
                isActive(item.path) && "bg-primary/20 border-primary/40 neon-glow-subtle"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                isActive(item.path) ? "text-primary" : "text-muted-foreground"
              )} />
              <span className={cn(
                "font-medium text-sm flex-1 text-left",
                isActive(item.path) ? "text-primary" : "text-foreground"
              )}>
                {item.label}
              </span>
              {item.children && (
                expanded === item.id 
                  ? <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  : <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
            </button>

            {/* Submenu */}
            {item.children && expanded === item.id && (
              <div className="ml-8 mt-2 space-y-1 animate-fade-in">
                {item.children.map((child) => (
                  <button
                    key={child.path}
                    onClick={() => navigate(child.path)}
                    className={cn(
                      "w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all",
                      "hover:bg-primary/10 hover:text-primary",
                      isActive(child.path) ? "text-primary bg-primary/10" : "text-muted-foreground"
                    )}
                  >
                    <FileText className="w-4 h-4" />
                    {child.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span>System Status: Online</span>
        </div>
      </div>
    </div>
  );
}
