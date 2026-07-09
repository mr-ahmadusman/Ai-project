import { Link } from "wouter";
import { Button } from "../ui/button";
import { Briefcase, Menu } from "lucide-react";
import { useState } from "react";

export function PublicNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4 justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
            <Briefcase size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-primary">NexCareer</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Home</Link>
          <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">About</Link>
          <Link href="/pricing" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Pricing</Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Log in</Link>
          <Link href="/signup">
            <Button>Get Started</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4 shadow-lg absolute w-full">
          <Link href="/" className="text-sm font-medium p-2 hover:bg-accent rounded-md">Home</Link>
          <Link href="/about" className="text-sm font-medium p-2 hover:bg-accent rounded-md">About</Link>
          <Link href="/pricing" className="text-sm font-medium p-2 hover:bg-accent rounded-md">Pricing</Link>
          <div className="h-px bg-border my-2"></div>
          <Link href="/login" className="text-sm font-medium p-2">Log in</Link>
          <Link href="/signup">
            <Button className="w-full mt-2">Get Started</Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
