import { Link, useLocation } from "wouter";
import { useAuth } from "../../context/AuthContext";
import { 
  LayoutDashboard, 
  FileText, 
  FileEdit, 
  Mic, 
  Mail, 
  Target, 
  User as UserIcon,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Briefcase
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function UserSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: FileText, label: "Resume Analyzer", href: "/resume-analyzer" },
    { icon: FileEdit, label: "Resume Builder", href: "/resume-builder" },
    { icon: Mic, label: "Mock Interview", href: "/mock-interview" },
    { icon: Mail, label: "Cover Letter", href: "/cover-letter" },
    { icon: Target, label: "Skill Gap", href: "/skill-gap" },
  ];

  return (
    <div 
      className={cn(
        "flex flex-col bg-background border-r h-screen sticky top-0 transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-primary tracking-tight">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Briefcase size={18} />
            </div>
            NexCareer
          </Link>
        )}
        {collapsed && (
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg mx-auto">
            <Briefcase size={18} />
          </div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="text-muted-foreground hover:text-foreground hidden md:block absolute -right-3 top-5 bg-background border rounded-full p-1 shadow-sm"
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
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-medium text-sm",
                isActive 
                  ? "bg-accent/50 text-primary" 
                  : "text-muted-foreground hover:bg-accent/20 hover:text-foreground"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-primary" : "text-muted-foreground")} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-border mt-auto">
        <Link 
          href="/profile"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-medium text-sm mb-2",
            location === "/profile" 
              ? "bg-accent/50 text-primary" 
              : "text-muted-foreground hover:bg-accent/20 hover:text-foreground"
          )}
        >
          <UserIcon size={20} />
          {!collapsed && <span>Profile</span>}
        </Link>
        
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-medium text-sm text-destructive hover:bg-destructive/10"
        >
          <LogOut size={20} />
          {!collapsed && <span>Log out</span>}
        </button>

        {!collapsed && user && (
          <div className="mt-4 flex items-center gap-3 px-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold truncate">{user.name}</span>
              <span className="text-xs text-muted-foreground truncate">{user.email}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
