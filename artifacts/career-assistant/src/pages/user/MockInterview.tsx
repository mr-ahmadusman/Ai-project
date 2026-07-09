import { useState, useRef, useEffect } from "react";
import { UserSidebar } from "../../components/layout/UserSidebar";
import { ChatBubble } from "../../components/ChatBubble";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { startInterview, submitAnswer, getInterviewResults } from "../../api/interviewApi";
import { Mic, Send, Bot, Play, Square, Award, AlertCircle, CheckCircle2 } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";

export default function MockInterview() {
  const [step, setStep] = useState<'setup' | 'interview' | 'results'>('setup');
  
  // Setup state
  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("intermediate");
  const [isStarting, setIsStarting] = useState(false);
  
  // Interview state
  const [interviewId, setInterviewId] = useState("");
  const [messages, setMessages] = useState<{sender: 'user'|'ai', text: string}[]>([]);
  const [input, setInput] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Results state
  const [results, setResults] = useState<any>(null);
  const [isLoadingResults, setIsLoadingResults] = useState(false);

  // Auto-scroll chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAiTyping]);

  const handleStart = async () => {
    if (!role) return;
    setIsStarting(true);
    try {
      const res = await startInterview(role, difficulty);
      setInterviewId(res.interviewId);
      setMessages([{ sender: 'ai', text: res.firstQuestion }]);
      setStep('interview');
    } catch (error) {
      console.error(error);
    } finally {
      setIsStarting(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isSending) return;
    
    const userText = input;
    setInput("");
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setIsSending(true);
    setIsAiTyping(true);
    
    try {
      const res = await submitAnswer(interviewId, userText);
      setMessages(prev => [...prev, { sender: 'ai', text: res.nextQuestion }]);
      
      if (res.isComplete) {
        handleEndInterview();
      }
    } catch (error) {
      console.error(error);
      setIsAiTyping(false);
    } finally {
      setIsSending(false);
      setIsAiTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEndInterview = async () => {
    setIsLoadingResults(true);
    setStep('results');
    try {
      const res = await getInterviewResults(interviewId);
      setResults(res);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingResults(false);
    }
  };

  const reset = () => {
    setStep('setup');
    setRole("");
    setMessages([]);
    setResults(null);
  };

  return (
    <div className="flex h-screen bg-muted/30">
      <UserSidebar />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        {step === 'setup' && (
          <div className="p-6 md:p-12 overflow-y-auto w-full max-w-4xl mx-auto flex-1 flex flex-col justify-center">
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mic size={32} />
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-4">Mock Interview AI</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Practice your interviewing skills with our conversational AI. Get realistic questions and personalized feedback.
              </p>
            </div>

            <Card className="shadow-lg border-primary/20 max-w-2xl mx-auto w-full">
              <CardHeader className="text-center pb-2">
                <CardTitle>Configure your interview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="space-y-2">
                  <Label className="text-base">Target Job Role</Label>
                  <Select value={role} onValueChange={setRole}>
                    <SelectTrigger className="h-14 text-lg">
                      <SelectValue placeholder="Select a role..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="frontend">Frontend Developer</SelectItem>
                      <SelectItem value="backend">Backend Developer</SelectItem>
                      <SelectItem value="fullstack">Full Stack Engineer</SelectItem>
                      <SelectItem value="pm">Product Manager</SelectItem>
                      <SelectItem value="design">UX/UI Designer</SelectItem>
                      <SelectItem value="data">Data Scientist</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-base">Difficulty Level</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {['beginner', 'intermediate', 'advanced'].map((level) => (
                      <div 
                        key={level}
                        className={`border rounded-xl p-4 text-center cursor-pointer transition-all ${
                          difficulty === level 
                            ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary/50' 
                            : 'hover:border-primary/50 hover:bg-muted/50 text-foreground'
                        }`}
                        onClick={() => setDifficulty(level)}
                      >
                        <span className="capitalize font-medium block">{level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-2 pb-8 px-6">
                <Button 
                  size="lg" 
                  className="w-full h-14 text-lg" 
                  onClick={handleStart}
                  disabled={!role || isStarting}
                >
                  {isStarting ? "Preparing Session..." : (
                    <>
                      <Play className="mr-2 fill-current" size={20} /> Start Interview
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}

        {step === 'interview' && (
          <div className="flex-1 flex flex-col w-full max-w-5xl mx-auto p-4 md:p-6 h-full overflow-hidden">
            <div className="flex items-center justify-between mb-4 bg-background p-4 rounded-xl shadow-sm border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-primary">
                  <Bot size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-foreground leading-none mb-1">AI Interviewer</h2>
                  <p className="text-xs text-muted-foreground">Role: <span className="capitalize">{role.replace('-', ' ')}</span></p>
                </div>
              </div>
              <Button variant="destructive" size="sm" onClick={handleEndInterview}>
                <Square size={14} className="mr-2 fill-current" /> End Interview
              </Button>
            </div>

            <Card className="flex-1 flex flex-col mb-4 overflow-hidden border-border/50 shadow-md">
              <CardContent className="flex-1 p-6 overflow-y-auto" ref={scrollRef}>
                <div className="space-y-6">
                  <div className="text-center text-xs text-muted-foreground mb-8">
                    Interview Started - {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                  
                  {messages.map((msg, i) => (
                    <ChatBubble 
                      key={i} 
                      sender={msg.sender} 
                      message={msg.text} 
                      timestamp={new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    />
                  ))}
                  
                  {isAiTyping && (
                    <ChatBubble sender="ai" message="" isTyping={true} />
                  )}
                </div>
              </CardContent>
              <CardFooter className="p-4 border-t bg-muted/20">
                <div className="relative w-full flex items-end gap-2">
                  <Textarea 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Type your answer here... (Press Enter to send)"
                    className="min-h-[60px] max-h-[150px] resize-none pr-12 focus-visible:ring-primary/50"
                    disabled={isSending || isAiTyping}
                  />
                  <Button 
                    className="h-14 w-14 shrink-0 rounded-xl"
                    onClick={handleSend}
                    disabled={!input.trim() || isSending || isAiTyping}
                  >
                    <Send size={20} />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </div>
        )}

        {step === 'results' && (
          <div className="p-6 md:p-8 overflow-y-auto w-full max-w-5xl mx-auto flex-1">
            {isLoadingResults ? (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6"></div>
                <h2 className="text-2xl font-bold text-foreground">Analyzing your performance...</h2>
                <p className="text-muted-foreground mt-2">Evaluating STAR format, technical accuracy, and communication.</p>
              </div>
            ) : results && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">Interview Results</h1>
                    <p className="text-muted-foreground">Detailed feedback on your performance.</p>
                  </div>
                  <Button onClick={reset} variant="outline">
                    Practice Again
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Overall Score */}
                  <Card className="md:col-span-1 border-primary/20 shadow-md bg-primary text-primary-foreground">
                    <CardContent className="p-8 flex flex-col items-center justify-center h-full text-center">
                      <Award size={48} className="mb-4 text-secondary" />
                      <div className="text-6xl font-black mb-2">{results.score}<span className="text-3xl text-primary-foreground/60">/100</span></div>
                      <h3 className="text-xl font-bold mb-2">Overall Score</h3>
                      <p className="text-primary-foreground/80 text-sm">
                        {results.score >= 80 ? "Excellent performance! You're ready for the real thing." :
                         results.score >= 60 ? "Good job, but there's room for improvement." :
                         "Keep practicing. Focus on the feedback below."}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Summary */}
                  <div className="md:col-span-2 grid grid-cols-1 gap-6">
                    <Card>
                      <CardHeader className="pb-3 border-b">
                        <CardTitle className="text-emerald-500 flex items-center gap-2">
                          <CheckCircle2 size={20} /> Your Strengths
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {results.strengths.map((s: string, i: number) => (
                            <li key={i} className="flex items-center gap-2 text-foreground font-medium">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> {s}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-3 border-b">
                        <CardTitle className="text-destructive flex items-center gap-2">
                          <AlertCircle size={20} /> Areas to Improve
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {results.weaknesses.map((w: string, i: number) => (
                            <li key={i} className="flex items-center gap-2 text-foreground font-medium">
                              <div className="w-1.5 h-1.5 rounded-full bg-destructive"></div> {w}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Per-Question Feedback */}
                <h2 className="text-2xl font-bold mt-12 mb-6">Question Breakdown</h2>
                <div className="space-y-6">
                  {results.feedback.map((item: any, i: number) => (
                    <Card key={i} className="overflow-hidden border-border/60">
                      <div className="bg-muted/50 p-4 border-b border-border/60 flex justify-between items-start gap-4">
                        <div className="flex gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                            Q{i+1}
                          </div>
                          <p className="font-semibold text-foreground leading-relaxed">{item.question}</p>
                        </div>
                        <Badge variant={item.rating === 'Good' ? 'success' : 'warning'} className="shrink-0">
                          {item.rating}
                        </Badge>
                      </div>
                      <CardContent className="p-6">
                        <div className="flex gap-3">
                          <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                            <Bot size={18} className="text-primary" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-primary mb-1 uppercase tracking-wider">AI Feedback</h4>
                            <p className="text-foreground leading-relaxed">{item.feedback}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
