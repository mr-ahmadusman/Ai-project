import { useEffect, useState } from "react";
import { AdminSidebar } from "../../components/layout/AdminSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { ScoreChart } from "../../components/ScoreChart";
import { getAnalytics } from "../../api/adminApi";
import { Download, Calendar, BarChart3, PieChart } from "lucide-react";
import { 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend 
} from 'recharts';

export default function Analytics() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    document.body.classList.add("theme-admin");
    getAnalytics().then(data => setStats(data));
    return () => document.body.classList.remove("theme-admin");
  }, []);

  if (!stats) return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;

  const COLORS = ['#02F5A1', '#05C786', '#099A6C', '#0E6C52'];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <AdminSidebar />
      
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2 text-foreground">Advanced Analytics</h1>
              <p className="text-muted-foreground">Deep dive into platform usage and trends.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-border text-foreground hover:bg-muted hover:text-primary">
                <Calendar size={16} className="mr-2" /> Last 30 Days
              </Button>
              <Button variant="adminPrimary">
                <Download size={16} className="mr-2" /> Export CSV
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Avg Scores Line Chart */}
            <Card className="theme-admin-surface border-border lg:col-span-2">
              <CardHeader className="border-b border-border/50">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 size={18} className="text-primary" /> Average ATS Scores (Global)
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ScoreChart 
                  data={stats.avgScores} 
                  type="line" 
                  theme="admin" 
                  height={300}
                />
              </CardContent>
            </Card>

            {/* Top Roles Bar Chart */}
            <Card className="theme-admin-surface border-border">
              <CardHeader className="border-b border-border/50">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 size={18} className="text-primary" /> Most Analyzed Roles
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ScoreChart 
                  data={stats.topRoles} 
                  type="bar" 
                  theme="admin" 
                  height={300}
                  xAxisKey="name"
                  dataKey="count"
                />
              </CardContent>
            </Card>

            {/* Interview Completion Pie */}
            <Card className="theme-admin-surface border-border">
              <CardHeader className="border-b border-border/50">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <PieChart size={18} className="text-primary" /> Mock Interview Completion Rate
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 flex justify-center items-center h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={stats.interviewCompletion}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {stats.interviewCompletion.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0F2A2F', borderColor: '#1C3A40', color: '#E6FDF6' }}
                      itemStyle={{ color: '#02F5A1' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
