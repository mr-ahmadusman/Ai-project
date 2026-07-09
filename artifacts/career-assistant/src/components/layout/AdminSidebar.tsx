import { Link, useLocation } from "wouter";
import { useAuth } from "../../context/AuthContext";
import { 
  LayoutDashboard, 
  Users, 
  BriefcaseBusiness, 
  BarChart3,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Briefcase
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  // Note: App is wrapped in an admin theme context or layout so CSS vars correspond to admin theme
  const navItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/admin/dashboard" },
    { icon: Users, label: "Users", href: "/admin/users" },
    { icon: BriefcaseBusiness, label: "Job Roles", href: "/admin/job-roles" },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
  ];

  return (
    <div 
      className={cn(
        "flex flex-col bg-background border-r border-border h-screen sticky top-0 transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-border">
        {!collapsed && (
          <Link href="/admin/dashboard" className="flex items-center gap-2 font-bold text-xl text-foreground tracking-tight">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Briefcase size={18} />
            </div>
            Admin<span className="text-primary">Panel</span>
          </Link>
        )}
        {collapsed && (
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg mx-auto">
            <Briefcase size={18} />
          </div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="text-muted-foreground hover:text-foreground hidden md:block absolute -right-3 top-5 bg-card border border-border rounded-full p-1 shadow-sm"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-medium text-sm group",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20" 
                  : "text-muted-foreground hover:bg-card hover:text-foreground border border-transparent"
              )}
            >
              <item.icon size={20} className={cn(
                "transition-colors",
                isActive ? "text-primary drop-shadow-[0_0_8px_rgba(2,245,161,0.5)]" : "text-muted-foreground group-hover:text-primary/70"
              )} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-border mt-auto">
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-medium text-sm text-destructive hover:bg-destructive/10"
        >
          <LogOut size={20} />
          {!collapsed && <span>Log out</span>}
        </button>

        {!collapsed && user && (
          <div className="mt-4 flex items-center gap-3 px-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold shadow-[0_0_10px_rgba(2,245,161,0.2)]">
              {user.name.charAt(0)}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold truncate text-foreground">{user.name}</span>
              <span className="text-xs text-muted-foreground truncate">{user.email}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
