import { useAuth } from "../../context/AuthContext";
import { UserSidebar } from "../../components/layout/UserSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { ScoreChart } from "../../components/ScoreChart";
import { Link } from "wouter";
import { 
  FileText, 
  Mic, 
  Target, 
  TrendingUp, 
  ArrowRight,
  Clock,
  CheckCircle2,
  Award
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  // Mock data for the chart
  const scoreHistory = [
    { date: 'May 1', score: 65 },
    { date: 'May 5', score: 72 },
    { date: 'May 10', score: 75 },
    { date: 'May 15', score: 82 },
    { date: 'May 20', score: 85 },
    { date: 'May 25', score: 89 },
    { date: 'May 30', score: 92 },
  ];

  // Mock recent activity
  const activities = [
    { id: 1, type: 'resume', title: 'Analyzed Frontend Developer Resume', date: '2 hours ago', status: 'completed', score: 92 },
    { id: 2, type: 'interview', title: 'Mock Interview: React Developer', date: 'Yesterday', status: 'completed', score: 85 },
    { id: 3, type: 'cover_letter', title: 'Generated Cover Letter for Google', date: '2 days ago', status: 'completed' },
    { id: 4, type: 'resume', title: 'Updated UI Engineer Resume', date: '4 days ago', status: 'completed', score: 88 },
    { id: 5, type: 'skill_gap', title: 'Checked Skill Gap for Senior UX', date: '1 week ago', status: 'completed' },
  ];

  const quickStats = [
    { label: "Total Resumes Analyzed", value: "12", icon: FileText, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Interviews Taken", value: "5", icon: Mic, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Average ATS Score", value: "84%", icon: Target, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Current Streak", value: "4 Days", icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-500/10" },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <UserSidebar />
      
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Banner */}
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 mb-8 relative overflow-hidden flex justify-between items-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="relative z-10">
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name.split(' ')[0]}! 👋</h1>
              <p className="text-primary-foreground/80">Your career trajectory is looking great. Ready to take the next step?</p>
            </div>
            <div className="hidden md:flex relative z-10 w-24 h-24 bg-secondary rounded-full items-center justify-center border-4 border-primary-foreground/20 shadow-lg text-primary">
              <Award size={40} />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, i) => (
              <Card key={i} className="border-border/50 shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart Section */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="border-border/50 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-bold">ATS Score Progression</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScoreChart data={scoreHistory} type="area" height={280} />
                </CardContent>
              </Card>

              {/* Quick Actions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Analyze Resume", desc: "Get instant AI feedback", icon: FileText, href: "/resume-analyzer" },
                  { title: "Start Mock Interview", desc: "Practice with AI avatar", icon: Mic, href: "/mock-interview" },
                ].map((action, i) => (
                  <Link key={i} href={action.href}>
                    <Card className="border-border/50 shadow-sm hover:border-primary/30 hover:shadow-md transition-all cursor-pointer h-full group">
                      <CardContent className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-secondary/50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            <action.icon size={20} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{action.title}</h3>
                            <p className="text-xs text-muted-foreground">{action.desc}</p>
                          </div>
                        </div>
                        <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="lg:col-span-1">
              <Card className="border-border/50 shadow-sm h-full flex flex-col">
                <CardHeader className="border-b pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold">Recent Activity</CardTitle>
                    <Button variant="ghost" size="sm" className="text-xs">View All</Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0 flex-1 overflow-auto">
                  <div className="divide-y divide-border/50">
                    {activities.map((activity) => (
                      <div key={activity.id} className="p-4 hover:bg-muted/30 transition-colors flex gap-4">
                        <div className="mt-1">
                          {activity.type === 'resume' ? (
                            <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
                              <FileText size={14} />
                            </div>
                          ) : activity.type === 'interview' ? (
                            <div className="w-8 h-8 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center">
                              <Mic size={14} />
                            </div>
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center">
                              <Target size={14} />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{activity.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="flex items-center text-xs text-muted-foreground">
                              <Clock size={12} className="mr-1" /> {activity.date}
                            </span>
                            {activity.score && (
                              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                                Score: {activity.score}
                              </Badge>
                            )}
                          </div>
                        </div>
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
