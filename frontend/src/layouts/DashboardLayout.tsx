import { Outlet } from "react-router-dom";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { UserProfile } from "@/components/UserProfile";
import { Chatbot } from "@/components/Chatbot";
import { CyberBackground } from "@/components/CyberBackground";
import { VerisLogo } from "@/components/VerisLogo";

export function DashboardLayout() {
  return (
    <div className="relative min-h-screen flex">
      <CyberBackground showGrid={false} showOrbs />

      {/* Sidebar */}
      <div className="relative z-20">
        <DashboardSidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Top Bar */}
        <header className="h-16 px-6 flex items-center justify-between border-b border-border/30 glass-panel rounded-none">
          <div className="hidden lg:block">
            <VerisLogo size="sm" />
          </div>
          <div className="ml-auto">
            <UserProfile />
          </div>
        </header>

        {/* Content + Chatbot */}
        <div className="flex-1 flex">
          {/* Main Content */}
          <main className="flex-1 p-6 overflow-auto">
            <Outlet />
          </main>

          {/* Chatbot - Right Side */}
          <aside className="w-80 lg:w-96 p-4 hidden md:block">
            <Chatbot />
          </aside>
        </div>
      </div>
    </div>
  );
}
