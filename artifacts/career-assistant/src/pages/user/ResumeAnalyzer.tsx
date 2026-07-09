import { useState } from "react";
import { UserSidebar } from "../../components/layout/UserSidebar";
import { ResumeUploadBox } from "../../components/ResumeUploadBox";
import { ATSScoreCard } from "../../components/ATSScoreCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Textarea } from "../../components/ui/textarea";
import { Label } from "../../components/ui/label";
import { useToast } from "../../components/ui/use-toast";
import { analyzeResume } from "../../api/resumeApi";
import { 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Download, 
  Share2, 
  RefreshCw,
  Zap
} from "lucide-react";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!file) {
      toast({ variant: "destructive", title: "Error", description: "Please upload a resume first." });
      return;
    }
    
    setIsAnalyzing(true);
    try {
      const data = await analyzeResume(file, jobDescription);
      setResults(data);
      toast({ title: "Analysis Complete", description: "Your resume has been successfully analyzed." });
    } catch (error) {
      toast({ variant: "destructive", title: "Analysis Failed", description: "Something went wrong during analysis." });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResults(null);
    setJobDescription("");
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <UserSidebar />
      
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Resume Analyzer</h1>
            <p className="text-muted-foreground">Upload your resume and get an instant ATS score and tailored feedback.</p>
          </div>

          {!results ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Resume</CardTitle>
                    <CardDescription>PDF or DOCX format (Max 5MB)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResumeUploadBox 
                      onUpload={setFile} 
                      isProcessing={isAnalyzing} 
                    />
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="h-full flex flex-col">
                  <CardHeader>
                    <CardTitle>Target Job Description <span className="text-xs font-normal text-muted-foreground">(Optional but recommended)</span></CardTitle>
                    <CardDescription>Paste the job description to get a tailored ATS match score.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <Textarea 
                      placeholder="Paste job description here..." 
                      className="flex-1 min-h-[200px] resize-none"
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      disabled={isAnalyzing}
                    />
                    <Button 
                      className="w-full mt-6 h-12 text-base" 
                      onClick={handleAnalyze}
                      disabled={!file || isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <>
                          <RefreshCw className="mr-2 h-5 w-5 animate-spin" /> Analyzing...
                        </>
                      ) : (
                        <>
                          <Zap className="mr-2 h-5 w-5" /> Analyze Resume
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Results Header Actions */}
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={handleReset}>
                  <RefreshCw size={16} className="mr-2" /> Analyze Another
                </Button>
                <Button variant="outline">
                  <Share2 size={16} className="mr-2" /> Share Result
                </Button>
                <Button>
                  <Download size={16} className="mr-2" /> Download PDF Report
                </Button>
              </div>

              {/* Score Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-1 border-primary/20 shadow-md">
                  <CardContent className="p-8 flex flex-col items-center justify-center h-full">
                    <ATSScoreCard score={results.score} size="lg" />
                    <p className="mt-4 text-center text-sm text-muted-foreground">
                      Your resume is a {results.score >= 75 ? 'strong' : results.score >= 50 ? 'fair' : 'weak'} match for this role.
                    </p>
                  </CardContent>
                </Card>

                <Card className="md:col-span-2">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="text-amber-500" size={20} />
                      Missing Keywords
                    </CardTitle>
                    <CardDescription>
                      These skills were found in the job description but are missing from your resume.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {results.missingKeywords.map((keyword: string, i: number) => (
                        <Badge key={i} variant="warning" className="px-3 py-1.5 text-sm font-medium">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Feedback */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="text-emerald-500" size={20} />
                      Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      {results.strengths.map((item: string, i: number) => (
                        <li key={i} className="flex gap-3 text-foreground">
                          <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <XCircle className="text-destructive" size={20} />
                      Areas for Improvement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      {results.improvements.map((item: string, i: number) => (
                        <li key={i} className="flex gap-3 text-foreground">
                          <XCircle size={18} className="text-destructive flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-8 p-4 bg-secondary/30 rounded-xl border border-secondary flex flex-col items-start gap-3">
                      <h4 className="font-semibold text-primary">Need help fixing these issues?</h4>
                      <p className="text-sm text-muted-foreground">Use our AI Resume Builder to automatically rewrite and optimize your bullet points.</p>
                      <Button variant="secondary" size="sm" className="mt-2">Go to Resume Builder</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
