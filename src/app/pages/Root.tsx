import { Outlet, Link, useLocation } from "react-router";
import { Network, BarChart3, Activity, GitBranch, AlertTriangle, Settings as SettingsIcon, Cpu, Home, Menu, X } from "lucide-react";
import { useState } from "react";

export function Root() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", icon: Home, label: "Overview" },
    { path: "/architecture", icon: GitBranch, label: "Architecture" },
    { path: "/monitor", icon: Activity, label: "Monitor" },
    { path: "/graph", icon: Network, label: "Graph" },
    { path: "/detection", icon: AlertTriangle, label: "Detection" },
    { path: "/model", icon: Cpu, label: "Model" },
    { path: "/alerts", icon: BarChart3, label: "Alerts" },
    { path: "/settings", icon: SettingsIcon, label: "Settings" },
  ];

  return (
    <div className="dark min-h-screen bg-[#0a0e27] text-white">
      {/* Header */}
      <header className="border-b border-[#00d4ff]/20 bg-[#0f172a]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6] flex items-center justify-center">
              <Network className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-[#00d4ff]">MuleNet</h1>
              <p className="text-xs text-gray-400">Real-Time Money Mule Detection</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? "bg-[#00d4ff]/20 text-[#00d4ff] shadow-[0_0_20px_rgba(0,212,255,0.3)]"
                      : "text-gray-400 hover:text-[#00d4ff] hover:bg-[#00d4ff]/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-full bg-[#10b981]/20 text-[#10b981] text-xs border border-[#10b981]/30">
              ● Live
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#00d4ff] hover:bg-[#00d4ff]/10 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#00d4ff]/20 bg-[#0f172a]">
            <nav className="container mx-auto px-4 py-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-all ${
                      isActive
                        ? "bg-[#00d4ff]/20 text-[#00d4ff]"
                        : "text-gray-400 hover:text-[#00d4ff] hover:bg-[#00d4ff]/10"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}