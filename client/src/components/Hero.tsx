import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserPlus, Info } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";

interface CompanyStats {
  totalDrivers: number;
  totalDeliveries: number;
  totalDistance: number;
  totalEvents: number;
}

export function Hero() {
  const { isAuthenticated } = useAuth();
  const { data: stats, isLoading } = useQuery<CompanyStats>({
    queryKey: ["/api/stats"],
  });

  return (
    <section className="relative overflow-hidden hero-gradient">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080" 
          alt="Highway with trucks at sunset" 
          className="w-full h-full object-cover opacity-30" 
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-primary/10 to-secondary/5"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Highway Kings
                <span className="text-gradient block">VTC</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-2">Delivering Excellence</p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join Europe's premier virtual trucking company. Professional drivers, challenging routes, 
                and a community that values excellence in every delivery.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0 animate-pulse"
                data-testid="button-apply"
                onClick={() => {
                  if (isAuthenticated) {
                    setTimeout(() => {
                      const joinElement = document.getElementById('join');
                      if (joinElement) {
                        joinElement.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        // Fallback to scrolling to the bottom of the page where the form should be
                        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                      }
                    }, 100);
                  } else {
                    window.location.href = '/api/login';
                  }
                }}
              >
                <UserPlus className="mr-2" size={20} />
                {isAuthenticated ? 'Apply Now - JOIN US!' : 'Login to Apply'}
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                data-testid="button-learn-more"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Info className="mr-2" size={20} />
                Learn More
              </Button>
            </div>
            
            {!isLoading && stats && (
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center" data-testid="stat-drivers">
                  <div className="text-3xl font-bold text-primary">{stats.totalDrivers}</div>
                  <div className="text-muted-foreground">Active Drivers</div>
                </div>
                <div className="text-center" data-testid="stat-deliveries">
                  <div className="text-3xl font-bold text-secondary">{stats.totalDeliveries.toLocaleString()}</div>
                  <div className="text-muted-foreground">Deliveries</div>
                </div>
                <div className="text-center" data-testid="stat-founded">
                  <div className="text-3xl font-bold text-accent">2019</div>
                  <div className="text-muted-foreground">Founded</div>
                </div>
              </div>
            )}
          </div>
          
          <div className="lg:justify-self-end">
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Driver Dashboard Preview</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-primary-foreground font-semibold">JM</span>
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Professional Driver</div>
                        <div className="text-sm text-muted-foreground">Senior Level</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-secondary">€47,250</div>
                      <div className="text-sm text-muted-foreground">Total Earnings</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-muted rounded-lg text-center">
                      <div className="text-xl font-bold text-primary">156</div>
                      <div className="text-xs text-muted-foreground">Jobs Completed</div>
                    </div>
                    <div className="p-3 bg-muted rounded-lg text-center">
                      <div className="text-xl font-bold text-secondary">98.2%</div>
                      <div className="text-xs text-muted-foreground">On-Time Rate</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
