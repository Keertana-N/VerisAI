import { User } from "lucide-react";

export function UserProfile() {
  return (
    <button className="flex items-center gap-3 px-4 py-2 rounded-lg glass-panel border-primary/20 hover:border-primary/40 transition-all duration-300 hover-3d">
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center border border-primary/30">
        <User className="w-5 h-5 text-primary" />
      </div>
      <div className="text-left hidden md:block">
        <p className="text-sm font-medium text-foreground">User</p>
        <p className="text-xs text-muted-foreground">MSME Account</p>
      </div>
    </button>
  );
}
