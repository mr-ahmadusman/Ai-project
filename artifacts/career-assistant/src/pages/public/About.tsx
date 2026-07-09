import { Link } from "wouter";
import { PublicNavbar } from "../../components/layout/PublicNavbar";
import { PublicFooter } from "../../components/layout/PublicFooter";
import { Card, CardContent } from "../../components/ui/card";
import { Shield, Target, Lightbulb, Users } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicNavbar />
      
      <main className="flex-1">
        {/* Header */}
        <section className="pt-20 pb-16 px-4 bg-secondary/10">
          <div className="container mx-auto text-center max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Mission</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We believe that everyone deserves a fair chance at their dream job. We're building AI tools to level the playing field, making expert career coaching accessible to all.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="prose prose-lg prose-blue max-w-none">
              <h2 className="text-3xl font-bold text-primary mb-6 text-center">Why We Built This</h2>
              <div className="flex flex-col md:flex-row gap-12 items-center mt-12">
                <div className="flex-1 space-y-6 text-muted-foreground">
                  <p>
                    The job search process is broken. Candidates spend hours crafting the perfect resume, only to be rejected by an automated Applicant Tracking System (ATS) before a human ever sees it.
                  </p>
                  <p>
                    We experienced this frustration firsthand. Brilliant engineers failing interviews because they didn't know how to structure their answers. Talented designers getting rejected because their resumes lacked specific keywords.
                  </p>
                  <p>
                    We built NexCareer to solve this. By leveraging advanced AI, we can provide the same quality of resume review, interview prep, and career strategy that previously cost thousands of dollars in professional coaching.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="aspect-square rounded-2xl bg-secondary flex items-center justify-center p-8 relative overflow-hidden shadow-xl">
                    <div className="absolute inset-0 bg-primary/5 pattern-dots"></div>
                    <Target size={120} className="text-primary relative z-10 opacity-80" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-muted/30 px-4">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Our Core Values</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: Shield, title: "Data Privacy", desc: "Your career data is yours. We never sell your personal information or resume details to third parties or recruiters." },
                { icon: Target, title: "Accuracy", desc: "We constantly train our AI models on real-world hiring data to ensure our ATS scores and interview feedback represent current industry standards." },
                { icon: Lightbulb, title: "Actionable Insights", desc: "We don't just tell you what's wrong; we tell you exactly how to fix it. Every piece of feedback comes with a concrete recommendation." },
                { icon: Users, title: "Accessibility", desc: "Premium career advice shouldn't be locked behind a paywall. We maintain robust free tiers to help those who need it most." }
              ].map((value, i) => (
                <Card key={i} className="border-none shadow-md">
                  <CardContent className="p-8 flex items-start gap-6">
                    <div className="w-14 h-14 rounded-full bg-secondary/50 flex flex-shrink-0 items-center justify-center text-primary">
                      <value.icon size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
