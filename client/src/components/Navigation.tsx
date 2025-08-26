import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Truck, Menu } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border nav-gradient backdrop-blur supports-[backdrop-filter]:nav-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-3" data-testid="link-logo">
              <div className="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center shadow-gradient">
                <Truck className="text-primary-foreground" size={20} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Highway Kings VTC</h1>
                <p className="text-xs text-muted-foreground">Delivering Excellence</p>
              </div>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" data-testid="link-home">
              <span className={`transition-colors font-medium ${
                location === "/" ? "text-foreground" : "text-muted-foreground hover:text-accent"
              }`}>
                Home
              </span>
            </Link>
            <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-accent transition-colors font-medium" data-testid="link-about">
              About
            </button>
            {!isAuthenticated && (
              <button 
                onClick={() => window.location.href = '/api/login'} 
                className="text-primary hover:text-primary/80 transition-colors font-medium animate-pulse" 
                data-testid="link-apply"
              >
                🚛 Login to Apply
              </button>
            )}
            {isAuthenticated && (
              <button 
                onClick={() => {
                  setTimeout(() => {
                    const joinElement = document.getElementById('join');
                    if (joinElement) {
                      joinElement.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      // Fallback to scrolling to the bottom where the form should be
                      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                    }
                  }, 100);
                }} 
                className="text-primary hover:text-primary/80 transition-colors font-medium animate-pulse" 
                data-testid="link-apply-authenticated"
              >
                🚛 APPLY NOW
              </button>
            )}
            <button onClick={() => document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-accent transition-colors font-medium" data-testid="link-jobs">
              Jobs
            </button>
            <button onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-accent transition-colors font-medium" data-testid="link-events">
              Events
            </button>
            <button onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-accent transition-colors font-medium" data-testid="link-gallery">
              Gallery
            </button>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-muted-foreground hover:text-accent transition-colors font-medium" data-testid="link-contact">
              Contact
            </button>
            {isAuthenticated && (
              <Link href="/dashboard" data-testid="link-dashboard">
                <span className={`transition-colors font-medium ${
                  location === "/dashboard" ? "text-foreground" : "text-muted-foreground hover:text-accent"
                }`}>
                  Dashboard
                </span>
              </Link>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <span className="hidden sm:block text-sm text-foreground">
                  Welcome, {(user as any)?.firstName || (user as any)?.email?.split('@')[0] || "Driver"}
                </span>
                <Button
                  onClick={() => window.location.href = "/api/logout"}
                  variant="outline"
                  data-testid="button-logout"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Button
                  onClick={() => window.location.href = "/api/login"}
                  className="button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0"
                  data-testid="button-login"
                >
                  Driver Login
                </Button>
              </div>
            )}
            
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu size={20} />
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-3">
              <Link href="/" data-testid="mobile-link-home">
                <span className="block py-2 text-foreground">Home</span>
              </Link>
              <button onClick={() => { document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block py-2 text-foreground" data-testid="mobile-link-about">
                About
              </button>
              <button onClick={() => { document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block py-2 text-foreground" data-testid="mobile-link-jobs">
                Jobs
              </button>
              <button onClick={() => { document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block py-2 text-foreground" data-testid="mobile-link-events">
                Events
              </button>
              <button onClick={() => { document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block py-2 text-foreground" data-testid="mobile-link-gallery">
                Gallery
              </button>
              <button onClick={() => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block py-2 text-foreground" data-testid="mobile-link-contact">
                Contact
              </button>
              {isAuthenticated && (
                <Link href="/dashboard" data-testid="mobile-link-dashboard">
                  <span className="block py-2 text-foreground">Dashboard</span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
