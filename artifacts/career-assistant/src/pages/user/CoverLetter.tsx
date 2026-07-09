import { useState } from "react";
import { UserSidebar } from "../../components/layout/UserSidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { useToast } from "../../components/ui/use-toast";
import { Copy, Download, Wand2, RefreshCw, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CoverLetter() {
  const { toast } = useToast();
  
  const [jobDesc, setJobDesc] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [tone, setTone] = useState<'Professional' | 'Friendly' | 'Confident'>('Professional');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    if (!jobDesc || !companyName || !jobRole) {
      toast({ variant: "destructive", title: "Missing Information", description: "Please fill out all fields before generating." });
      return;
    }

    setIsGenerating(true);
    
    // Mock API call delay
    setTimeout(() => {
      const mockResult = `Dear Hiring Manager at ${companyName},

I am writing to express my strong interest in the ${jobRole} position at ${companyName}. With my background and proven track record, I am confident in my ability to make an immediate impact on your team.

Throughout my career, I have consistently demonstrated the technical and leadership skills highlighted in your job description. [AI generated content based on job description would go here, matching the ${tone.toLowerCase()} tone requested].

What particularly draws me to ${companyName} is your commitment to innovation and excellence in the field. I am eager to bring my expertise to your organization and contribute to your ongoing success.

Thank you for considering my application. I look forward to the opportunity to discuss how my background, skills, and certifications will be beneficial to ${companyName}.

Sincerely,
[Your Name]`;

      setResult(mockResult);
      setIsGenerating(false);
      toast({ title: "Cover Letter Generated!", description: "Your custom cover letter is ready to edit." });
    }, 2500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    toast({ title: "Copied!", description: "Cover letter copied to clipboard." });
  };

  return (
    <div className="flex h-screen bg-muted/30">
      <UserSidebar />
      
      <main className="flex-1 p-6 md:p-8 overflow-hidden flex flex-col">
        <div className="max-w-6xl mx-auto w-full h-full flex flex-col">
          <div className="mb-6 shrink-0">
            <h1 className="text-3xl font-bold text-foreground mb-2">Cover Letter Generator</h1>
            <p className="text-muted-foreground">Instantly draft tailored cover letters that match the job description perfectly.</p>
          </div>

          <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden pb-4">
            {/* Left Side - Form */}
            <Card className="w-full lg:w-5/12 flex flex-col shadow-sm border-border/50 shrink-0 lg:shrink h-fit max-h-full overflow-y-auto">
              <CardHeader className="pb-4 border-b shrink-0 bg-muted/20">
                <CardTitle>Job Details</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6 shrink-0">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2 sm:col-span-1">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input 
                      id="companyName" 
                      placeholder="e.g. Google, Acme Corp" 
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2 col-span-2 sm:col-span-1">
                    <Label htmlFor="jobRole">Job Role / Title</Label>
                    <Input 
                      id="jobRole" 
                      placeholder="e.g. Frontend Engineer" 
                      value={jobRole}
                      onChange={(e) => setJobRole(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center mb-1">
                    <Label htmlFor="jobDesc">Job Description</Label>
                    <span className="text-xs text-muted-foreground">Paste the full description here</span>
                  </div>
                  <Textarea 
                    id="jobDesc" 
                    placeholder="Responsibilities, requirements, qualifications..." 
                    className="min-h-[200px] resize-none"
                    value={jobDesc}
                    onChange={(e) => setJobDesc(e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Writing Tone</Label>
                  <div className="flex flex-wrap gap-2">
                    {(['Professional', 'Friendly', 'Confident'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setTone(t)}
                        className={cn(
                          "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                          tone === t 
                            ? "bg-primary text-primary-foreground border-primary shadow-md" 
                            : "bg-background text-foreground border-border hover:border-primary/50"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <Button 
                  className="w-full h-12 text-base font-semibold" 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <><RefreshCw className="mr-2 h-5 w-5 animate-spin" /> Drafting Letter...</>
                  ) : (
                    <><Wand2 className="mr-2 h-5 w-5" /> Generate Cover Letter</>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Right Side - Result */}
            <Card className="w-full lg:w-7/12 flex flex-col shadow-sm border-border/50 h-full">
              <CardHeader className="pb-4 border-b shrink-0 flex flex-row justify-between items-center bg-muted/20 space-y-0">
                <CardTitle>Generated Output</CardTitle>
                {result && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                      <Copy size={14} className="mr-1.5" /> Copy
                    </Button>
                    <Button size="sm">
                      <Download size={14} className="mr-1.5" /> PDF
                    </Button>
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-0 flex-1 relative bg-white">
                {!result ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground p-8 text-center bg-muted/10">
                    <Mail size={64} className="mb-4 text-border opacity-50" />
                    <p className="text-lg font-medium">Your letter will appear here</p>
                    <p className="text-sm">Fill out the details on the left to get started.</p>
                  </div>
                ) : (
                  <Textarea 
                    value={result}
                    onChange={(e) => setResult(e.target.value)}
                    className="w-full h-full min-h-full border-0 rounded-none focus-visible:ring-0 resize-none p-8 font-serif text-[11pt] leading-relaxed text-gray-800 bg-transparent"
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
