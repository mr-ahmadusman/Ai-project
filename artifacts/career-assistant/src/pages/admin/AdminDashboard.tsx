import { useEffect, useState } from "react";
import { AdminSidebar } from "../../components/layout/AdminSidebar";
import { ScoreChart } from "../../components/ScoreChart";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { getAnalytics, getUsers } from "../../api/adminApi";
import { 
  Users, 
  FileText, 
  Mic, 
  Mail,
  ArrowUpRight,
  Activity
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [recentUsers, setRecentUsers] = useState<any[]>([]);

  useEffect(() => {
    // Add the admin theme class to the body for correct CSS variables
    document.body.classList.add("theme-admin");
    
    // Fetch data
    getAnalytics().then(data => setStats(data));
    getUsers().then(users => setRecentUsers(users.slice(0, 5)));

    return () => {
      document.body.classList.remove("theme-admin");
    };
  }, []);

  if (!stats) return <div className="min-h-screen bg-background text-foreground flex items-center justify-center">Loading...</div>;

  const statCards = [
    { label: "Total Users", value: stats.totals.users.toLocaleString(), icon: Users },
    { label: "Resumes Analyzed", value: stats.totals.resumesAnalyzed.toLocaleString(), icon: FileText },
    { label: "Interviews Conducted", value: stats.totals.interviewsConducted.toLocaleString(), icon: Mic },
    { label: "Cover Letters Generated", value: stats.totals.coverLetters.toLocaleString(), icon: Mail },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <AdminSidebar />
      
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold mb-2">Platform Overview</h1>
              <p className="text-muted-foreground">Monitor system metrics and user activity.</p>
            </div>
            <Badge variant="adminAccent" className="px-3 py-1 text-sm border border-primary/20">
              <Activity size={14} className="mr-2" /> Live Status: Healthy
            </Badge>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, i) => (
              <Card key={i} className="theme-admin-surface border-border hover:border-primary/50 transition-colors group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                      <stat.icon size={24} />
                    </div>
                    <span className="flex items-center text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
                      +12% <ArrowUpRight size={12} className="ml-1" />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-foreground mb-1 drop-shadow-[0_0_8px_rgba(2,245,161,0.2)]">{stat.value}</h3>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart */}
            <div className="lg:col-span-2">
              <Card className="theme-admin-surface border-border h-full">
                <CardHeader className="pb-2 border-b border-border/50 mb-4">
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Activity size={18} className="text-primary" /> Daily Signups (30 Days)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScoreChart 
                    data={stats.dailySignups} 
                    type="area" 
                    theme="admin" 
                    height={320}
                    dataKey="count"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Recent Signups Table */}
            <div className="lg:col-span-1">
              <Card className="theme-admin-surface border-border h-full flex flex-col">
                <CardHeader className="border-b border-border/50 pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold">Recent Signups</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-0 flex-1 overflow-auto">
                  <div className="divide-y divide-border/50">
                    {recentUsers.map((user) => (
                      <div key={user.id} className="p-4 hover:bg-muted/10 transition-colors flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-bold text-sm border border-primary/20">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                        <Badge 
                          variant={user.status === 'Active' ? 'adminAccent' : 'destructive'} 
                          className="text-[10px] px-2 py-0.5 rounded border border-current"
                        >
                          {user.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
