import { useState } from "react";
import { UserSidebar } from "../../components/layout/UserSidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Button } from "../../components/ui/button";
import { Target, ArrowUpRight, BookOpen, Search, CheckCircle2, XCircle } from "lucide-react";

export default function SkillGap() {
  const [role, setRole] = useState("frontend");

  // Mock data based on selected role
  const skillData = [
    { required: "React / Next.js", current: "React", status: "match", match: 100 },
    { required: "TypeScript", current: "JavaScript", status: "partial", match: 50 },
    { required: "State Management (Redux/Zustand)", current: "Redux", status: "match", match: 100 },
    { required: "GraphQL", current: "REST APIs only", status: "missing", match: 0 },
    { required: "Testing (Jest/Cypress)", current: "None", status: "missing", match: 0 },
    { required: "Tailwind CSS", current: "Tailwind CSS", status: "match", match: 100 },
    { required: "CI/CD pipelines", current: "Basic Git", status: "partial", match: 30 },
  ];

  const overallMatch = Math.round(skillData.reduce((acc, curr) => acc + curr.match, 0) / skillData.length);

  const courses = [
    { title: "Advanced TypeScript for React Developers", platform: "Udemy", level: "Intermediate", url: "#" },
    { title: "GraphQL with Apollo Server & Client", platform: "Frontend Masters", level: "Advanced", url: "#" },
    { title: "Testing JavaScript Applications", platform: "TestingJavascript.com", level: "All Levels", url: "#" },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      <UserSidebar />
      
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Skill Gap Analysis</h1>
              <p className="text-muted-foreground">Compare your current skillset against market requirements.</p>
            </div>
            
            <div className="w-full md:w-72 space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Search size={14} /> Target Job Role
              </label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="bg-background border-primary/20">
                  <SelectValue placeholder="Select target role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="frontend">Senior Frontend Engineer</SelectItem>
                  <SelectItem value="backend">Backend Developer</SelectItem>
                  <SelectItem value="fullstack">Full Stack Engineer</SelectItem>
                  <SelectItem value="pm">Product Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-1 border-primary/20 shadow-md">
              <CardContent className="p-8 flex flex-col items-center justify-center h-full text-center">
                <Target size={48} className="text-primary mb-4" />
                <div className="w-full space-y-2 mb-4">
                  <div className="flex justify-between items-end">
                    <span className="font-semibold text-foreground">Overall Match</span>
                    <span className="text-3xl font-bold text-primary">{overallMatch}%</span>
                  </div>
                  <Progress value={overallMatch} className="h-3" />
                </div>
                <p className="text-sm text-muted-foreground">
                  You meet {skillData.filter(s => s.status === 'match').length} out of {skillData.length} core requirements for this role.
                </p>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 shadow-sm border-border/50">
              <CardHeader className="pb-0">
                <CardTitle>Skill Comparison</CardTitle>
                <CardDescription>What you need vs. what you have based on your resume.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Required Skill</TableHead>
                      <TableHead>Your Current Skill</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {skillData.map((skill, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium text-foreground">{skill.required}</TableCell>
                        <TableCell className="text-muted-foreground">{skill.current}</TableCell>
                        <TableCell className="text-right">
                          {skill.status === 'match' ? (
                            <Badge variant="success" className="gap-1.5 px-2.5">
                              <CheckCircle2 size={12} /> Have
                            </Badge>
                          ) : skill.status === 'partial' ? (
                            <Badge variant="warning" className="gap-1.5 px-2.5">
                              <Target size={12} /> Partial
                            </Badge>
                          ) : (
                            <Badge variant="destructive" className="gap-1.5 px-2.5 bg-destructive/15 text-destructive border-transparent hover:bg-destructive/25">
                              <XCircle size={12} /> Missing
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Recommended Learning Path</h2>
            <p className="text-muted-foreground">Based on your missing skills, here are the top resources to close the gap.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {courses.map((course, i) => (
                <Card key={i} className="flex flex-col h-full hover:shadow-md transition-shadow border-border/50">
                  <CardHeader className="pb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
                      <BookOpen size={20} />
                    </div>
                    <CardTitle className="text-lg leading-tight line-clamp-2">{course.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-4">
                    <div className="flex gap-2 text-sm text-muted-foreground mb-1">
                      <span className="font-semibold text-foreground">{course.platform}</span>
                      <span>•</span>
                      <span>{course.level}</span>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto border-t border-border/40 mt-4 flex items-center justify-between">
                    <Button variant="ghost" className="w-full justify-between px-0 hover:bg-transparent hover:text-primary">
                      View Course <ArrowUpRight size={16} />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
