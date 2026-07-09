import { Link } from "wouter";
import { Briefcase, Twitter, Github, Linkedin } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function PublicFooter() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-secondary text-primary p-1.5 rounded-lg">
                <Briefcase size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight">NexCareer</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm mb-6 max-w-xs">
              AI-powered tools to analyze your resume, prepare for interviews, and land your dream job faster.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-primary-foreground/70 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Product</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/resume-analyzer" className="text-primary-foreground/70 hover:text-white text-sm transition-colors">Resume Analyzer</Link></li>
              <li><Link href="/resume-builder" className="text-primary-foreground/70 hover:text-white text-sm transition-colors">Resume Builder</Link></li>
              <li><Link href="/mock-interview" className="text-primary-foreground/70 hover:text-white text-sm transition-colors">Mock Interviews</Link></li>
              <li><Link href="/cover-letter" className="text-primary-foreground/70 hover:text-white text-sm transition-colors">Cover Letters</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/about" className="text-primary-foreground/70 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/pricing" className="text-primary-foreground/70 hover:text-white text-sm transition-colors">Pricing</Link></li>
              <li><a href="#" className="text-primary-foreground/70 hover:text-white text-sm transition-colors">Careers</a></li>
              <li><a href="#" className="text-primary-foreground/70 hover:text-white text-sm transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Stay Updated</h3>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Subscribe to our newsletter for the latest career tips.
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-primary-foreground/10 border-primary-foreground/20 text-white placeholder:text-primary-foreground/50 focus-visible:ring-secondary"
              />
              <Button variant="secondary">Subscribe</Button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            &copy; {new Date().getFullYear()} NexCareer. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
