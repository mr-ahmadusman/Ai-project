import { Link } from "wouter";
import { PublicNavbar } from "../../components/layout/PublicNavbar";
import { PublicFooter } from "../../components/layout/PublicFooter";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Check, X, HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for casual job seekers getting started.",
      features: [
        { name: "3 Resume Analyses per month", included: true },
        { name: "1 Basic Resume Template", included: true },
        { name: "1 Mock Interview per month", included: true },
        { name: "Standard Cover Letters", included: true },
        { name: "Skill Gap Analysis", included: false },
        { name: "AI Resume Rewrite", included: false },
        { name: "Priority Support", included: false },
      ],
      buttonText: "Get Started Free",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Pro",
      price: "$15",
      period: "/month",
      description: "Everything you need for an active job search.",
      features: [
        { name: "Unlimited Resume Analyses", included: true },
        { name: "All Premium Templates", included: true },
        { name: "10 Mock Interviews per month", included: true },
        { name: "Advanced Cover Letters", included: true },
        { name: "Skill Gap Analysis", included: true },
        { name: "AI Resume Rewrite (5/mo)", included: true },
        { name: "Priority Support", included: false },
      ],
      buttonText: "Start Pro Trial",
      buttonVariant: "default" as const,
      popular: true
    },
    {
      name: "Premium",
      price: "$29",
      period: "/month",
      description: "For professionals who want the ultimate edge.",
      features: [
        { name: "Unlimited Resume Analyses", included: true },
        { name: "All Premium Templates", included: true },
        { name: "Unlimited Mock Interviews", included: true },
        { name: "Advanced Cover Letters", included: true },
        { name: "Skill Gap Analysis", included: true },
        { name: "Unlimited AI Resume Rewrite", included: true },
        { name: "24/7 Priority Support", included: true },
      ],
      buttonText: "Go Premium",
      buttonVariant: "outline" as const,
      popular: false
    }
  ];

  const faqs = [
    {
      question: "Can I use NexCareer for free?",
      answer: "Yes! Our free tier includes access to basic resume analysis, one resume template, and one mock interview per month. It's perfectly fine for a casual job search."
    },
    {
      question: "How accurate is the ATS scoring?",
      answer: "Our ATS simulator is built on the same parsing logic used by major platforms like Workday, Greenhouse, and Lever. We analyze keyword density, formatting, and section headers to give you a realistic score."
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Absolutely. There are no long-term contracts. You can cancel your Pro or Premium subscription at any time from your account settings, and you'll retain access until the end of your billing period."
    },
    {
      question: "What happens during a mock interview?",
      answer: "You'll select a job role and difficulty level. Our AI will ask you questions one by one. You type or speak your answer, and the AI evaluates your response based on STAR methodology, technical accuracy, and communication style."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicNavbar />
      
      <main className="flex-1">
        {/* Pricing Header */}
        <section className="pt-20 pb-16 px-4 text-center">
          <div className="container mx-auto max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground">
              Invest in your career. Choose the plan that fits your job search needs.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan, i) => (
                <Card key={i} className={`relative flex flex-col h-full ${plan.popular ? 'border-primary shadow-lg scale-105 z-10' : 'border-border/60 shadow-sm'}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-0 right-0 flex justify-center">
                      <Badge className="bg-primary text-primary-foreground px-3 py-1 text-xs uppercase tracking-wider font-bold">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pt-8 pb-4">
                    <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                    <p className="text-muted-foreground text-sm h-10">{plan.description}</p>
                    <div className="mt-6 flex items-baseline justify-center">
                      <span className="text-5xl font-extrabold text-foreground">{plan.price}</span>
                      {plan.period && <span className="text-muted-foreground ml-1">{plan.period}</span>}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 pt-6">
                    <ul className="space-y-4">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-3">
                          {feature.included ? (
                            <Check size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <X size={20} className="text-muted-foreground/40 shrink-0 mt-0.5" />
                          )}
                          <span className={feature.included ? 'text-foreground' : 'text-muted-foreground line-through'}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 mt-auto">
                    <Link href="/signup" className="w-full">
                      <Button variant={plan.buttonVariant} className="w-full h-12 text-base font-semibold">
                        {plan.buttonText}
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Comparison Table (Simplified for mobile) */}
        <section className="py-20 px-4 bg-muted/30 hidden md:block">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">Compare Features</h2>
            <div className="bg-card rounded-xl border overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-muted/50 border-b">
                  <tr>
                    <th className="p-6 font-semibold w-2/5">Features</th>
                    <th className="p-6 font-semibold text-center w-1/5">Free</th>
                    <th className="p-6 font-semibold text-center w-1/5 bg-primary/5 text-primary">Pro</th>
                    <th className="p-6 font-semibold text-center w-1/5">Premium</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  <tr>
                    <td className="p-6 text-foreground font-medium">Monthly Resume Analyses</td>
                    <td className="p-6 text-center text-muted-foreground">3</td>
                    <td className="p-6 text-center font-bold bg-primary/5 text-primary">Unlimited</td>
                    <td className="p-6 text-center font-bold">Unlimited</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-foreground font-medium">Resume Templates</td>
                    <td className="p-6 text-center text-muted-foreground">1 Basic</td>
                    <td className="p-6 text-center font-bold bg-primary/5 text-primary">All Premium</td>
                    <td className="p-6 text-center font-bold">All Premium</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-foreground font-medium">AI Mock Interviews</td>
                    <td className="p-6 text-center text-muted-foreground">1 / month</td>
                    <td className="p-6 text-center font-bold bg-primary/5 text-primary">10 / month</td>
                    <td className="p-6 text-center font-bold">Unlimited</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-foreground font-medium">Skill Gap Analysis</td>
                    <td className="p-6 text-center text-muted-foreground">-</td>
                    <td className="p-6 text-center font-bold bg-primary/5 text-primary">Included</td>
                    <td className="p-6 text-center font-bold">Included</td>
                  </tr>
                  <tr>
                    <td className="p-6 text-foreground font-medium">Support</td>
                    <td className="p-6 text-center text-muted-foreground">Community</td>
                    <td className="p-6 text-center font-bold bg-primary/5 text-primary">Email</td>
                    <td className="p-6 text-center font-bold">24/7 Priority</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-4">
          <div className="container mx-auto max-w-3xl">
            <div className="flex items-center justify-center gap-3 mb-12">
              <HelpCircle className="text-primary" size={32} />
              <h2 className="text-3xl font-bold text-primary">Frequently Asked Questions</h2>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="mb-4 border border-border rounded-lg bg-card px-6">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary transition-colors py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                Still have questions? <a href="#" className="text-primary font-semibold hover:underline">Contact our support team.</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
