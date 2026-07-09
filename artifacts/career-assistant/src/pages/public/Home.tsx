import { Link } from "wouter";
import { PublicNavbar } from "../../components/layout/PublicNavbar";
import { PublicFooter } from "../../components/layout/PublicFooter";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { 
  FileText, 
  FileEdit, 
  Mic, 
  Mail, 
  Target, 
  CheckCircle2, 
  ArrowRight,
  Star,
  Users,
  Award
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicNavbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-24 pb-32 px-4 relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute inset-0 bg-secondary/20 -z-10 blur-3xl rounded-full w-[800px] h-[800px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          
          <Badge variant="secondary" className="mb-6 py-1.5 px-4 text-sm rounded-full">
            <span className="text-primary font-bold mr-2">New</span> AI-powered Cover Letter Generator
          </Badge>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary max-w-4xl tracking-tight mb-6">
            Land Your Dream Job with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-foreground">AI Precision</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10">
            NexCareer uses advanced AI to analyze your resume, build tailored cover letters, and conduct realistic mock interviews so you can stand out from the crowd.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8">
                Get Started for Free <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 px-8">
                Learn More
              </Button>
            </Link>
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 text-muted-foreground">
            <div className="flex flex-col items-center">
              <p className="text-3xl font-bold text-primary mb-1">10,000+</p>
              <p className="text-sm font-medium">Resumes Analyzed</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-3xl font-bold text-primary mb-1">95%</p>
              <p className="text-sm font-medium">ATS Pass Rate</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-3xl font-bold text-primary mb-1">4.9/5</p>
              <p className="text-sm font-medium">User Rating</p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-muted/30 px-4">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Everything You Need to Get Hired</h2>
              <p className="text-muted-foreground text-lg">
                Our suite of AI-powered tools covers every step of your job application journey.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: FileText, title: "Resume Analyzer", desc: "Get instant feedback on your resume. Identify missing keywords and improve your ATS match score." },
                { icon: FileEdit, title: "AI Resume Builder", desc: "Create professional, ATS-friendly resumes in minutes with our AI-assisted builder and templates." },
                { icon: Mic, title: "Mock Interview AI", desc: "Practice real interview questions with our interactive AI agent. Get instant, personalized feedback." },
                { icon: Mail, title: "Cover Letter Generator", desc: "Generate tailored cover letters based on your resume and specific job descriptions instantly." },
                { icon: Target, title: "Skill Gap Analysis", desc: "Compare your current skills with your target role and get recommendations on what to learn next." },
                { icon: Users, title: "Community Insights", desc: "See what skills and roles are trending in the market based on real-time data analysis." }
              ].map((feature, i) => (
                <Card key={i} className="border-border/50 hover:border-primary/20 transition-all hover:shadow-md group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <feature.icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 px-4">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">How It Works</h2>
              <p className="text-muted-foreground text-lg">
                Your journey to your next role, simplified.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-border -z-10"></div>
              
              {[
                { step: 1, title: "Upload Your Details", desc: "Upload your current resume or build a new one using our intuitive AI builder." },
                { step: 2, title: "Analyze & Optimize", desc: "Get an ATS score and let our AI suggest improvements, keywords, and phrasing." },
                { step: 3, title: "Prepare & Apply", desc: "Generate a custom cover letter and practice your answers in a realistic mock interview." }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center relative bg-background">
                  <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold mb-6 shadow-xl border-4 border-background">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-primary text-primary-foreground px-4">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
              <p className="text-primary-foreground/70 text-lg">
                Join thousands of professionals who accelerated their careers.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Sarah Jenkins", role: "Product Manager", quote: "The mock interview feature was a game-changer. I went into my final round feeling incredibly confident and got the offer!" },
                { name: "David Chen", role: "Frontend Developer", quote: "I didn't realize how much my old resume was holding me back. The ATS analyzer helped me optimize it and my callback rate doubled." },
                { name: "Elena Rodriguez", role: "UX Designer", quote: "Writing cover letters used to take me hours. Now it takes minutes, and they sound more professional and tailored than ever before." }
              ].map((testimonial, i) => (
                <Card key={i} className="bg-primary-foreground text-foreground border-none shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex text-amber-500 mb-6">
                      {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                    </div>
                    <p className="text-lg italic mb-6">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-bold text-lg">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-primary">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 px-4 text-center">
          <div className="container mx-auto max-w-4xl bg-secondary/30 rounded-3xl p-12 md:p-20 border border-secondary">
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">Ready to Accelerate Your Career?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Create your free account today and start optimizing your job application process.
            </p>
            <Link href="/signup">
              <Button size="lg" className="text-lg h-14 px-10 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Create Free Account
              </Button>
            </Link>
            <p className="mt-6 text-sm text-muted-foreground">No credit card required. Cancel anytime.</p>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
