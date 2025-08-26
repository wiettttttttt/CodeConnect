import { Card, CardContent } from "@/components/ui/card";
import { Award, Shield } from "lucide-react";

export function About() {
  const leaders = [
    { name: "Marcus Thompson", role: "CEO & Founder", color: "primary" },
    { name: "Sarah Mitchell", role: "Operations Manager", color: "secondary" },
    { name: "David Rodriguez", role: "Fleet Coordinator", color: "accent" },
  ];

  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">About Highway Kings VTC</h2>
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg">
                Founded in 2019, Highway Kings VTC has established itself as one of Europe's most respected 
                virtual trucking companies. We pride ourselves on professional service, reliable drivers, 
                and a commitment to excellence in every delivery.
              </p>
              <p>
                Our company operates across both Euro Truck Simulator 2 and American Truck Simulator, 
                with a focus on realistic gameplay and professional standards that mirror real-world 
                logistics operations.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <Card className="p-4 card-gradient border border-border shadow-gradient">
                <CardContent className="p-0">
                  <Award className="text-primary mb-3" size={24} />
                  <h4 className="font-semibold text-foreground mb-2">TruckersMP Verified</h4>
                  <p className="text-sm text-muted-foreground">Official verification status with red name and checkmark</p>
                </CardContent>
              </Card>
              <Card className="p-4 card-gradient border border-border shadow-gradient">
                <CardContent className="p-0">
                  <Shield className="text-secondary mb-3" size={24} />
                  <h4 className="font-semibold text-foreground mb-2">Professional Standards</h4>
                  <p className="text-sm text-muted-foreground">Strict recruitment and operational procedures</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="space-y-6">
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern logistics center with trucks" 
              className="rounded-xl shadow-lg w-full h-auto" 
            />
            
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <h4 className="font-semibold text-foreground mb-4">Leadership Team</h4>
                <div className="space-y-4">
                  {leaders.map((leader, index) => (
                    <div key={index} className="flex items-center space-x-4" data-testid={`leader-${index}`}>
                      <div className={`w-12 h-12 bg-${leader.color} rounded-full flex items-center justify-center`}>
                        <span className="text-sm font-semibold text-white">
                          {leader.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{leader.name}</div>
                        <div className="text-sm text-muted-foreground">{leader.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
