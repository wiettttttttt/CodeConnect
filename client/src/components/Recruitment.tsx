import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { CheckCircle, Users, Calendar, Trophy, Palette, Send } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface ApplicationForm {
  firstName: string;
  lastName: string;
  truckersmpId: string;
  discordUsername: string;
  ageRange: string;
  previousExperience: string;
  agreeToRules: boolean;
}

export function Recruitment() {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState<ApplicationForm>({
    firstName: "",
    lastName: "",
    truckersmpId: "",
    discordUsername: "",
    ageRange: "",
    previousExperience: "",
    agreeToRules: false,
  });

  const applicationMutation = useMutation({
    mutationFn: async (data: Omit<ApplicationForm, "agreeToRules">) => {
      await apiRequest("POST", "/api/applications", data);
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted!",
        description: "We'll review your application and get back to you soon.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        truckersmpId: "",
        discordUsername: "",
        ageRange: "",
        previousExperience: "",
        agreeToRules: false,
      });
    },
    onError: () => {
      toast({
        title: "Application Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeToRules) {
      toast({
        title: "Agreement Required",
        description: "Please agree to the VTC rules and regulations.",
        variant: "destructive",
      });
      return;
    }

    const { agreeToRules, ...applicationData } = formData;
    applicationMutation.mutate(applicationData);
  };

  const updateFormData = (field: keyof ApplicationForm, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const requirements = [
    { icon: CheckCircle, title: "TruckersMP Account", desc: "Valid account with clean record" },
    { icon: CheckCircle, title: "Discord Required", desc: "For communication and coordination" },
    { icon: CheckCircle, title: "Minimum Age: 16", desc: "Maturity and professionalism required" },
    { icon: CheckCircle, title: "Active Participation", desc: "Regular convoy attendance expected" },
  ];

  const benefits = [
    { icon: Users, title: "Professional Community" },
    { icon: Calendar, title: "Regular Events" },
    { icon: Trophy, title: "Driver Rankings" },
    { icon: Palette, title: "Custom Paint Jobs" },
  ];

  return (
    <section id="join" className="py-20 bg-gradient-to-br from-muted via-background to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">🚛 Join Highway Kings VTC Today!</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Ready to take your virtual trucking career to the next level? Apply now and become part of our professional family.
          </p>
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg">
            <span className="text-primary font-semibold">✅ Applications Open</span>
            <span className="ml-2 text-muted-foreground">• Fast Review Process</span>
          </div>
        </div>
        
        {!isAuthenticated ? (
          <div className="text-center bg-blue-900/20 border border-blue-600/30 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-blue-300 mb-4">🔐 Login Required to Apply</h3>
            <p className="text-blue-200 mb-6">
              To submit your application to Highway Kings VTC, please log in with your account first. This ensures your application is properly tracked and processed.
            </p>
            <Button
              onClick={() => window.location.href = '/api/login'}
              className="button-gradient text-primary-foreground hover:opacity-90 py-3 px-6 text-lg font-semibold shadow-gradient border-0"
              data-testid="button-login-to-apply"
            >
              🚛 Login to Start Application
            </Button>
          </div>
        ) : (
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Requirements</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3" data-testid="requirement-0">
                  <CheckCircle className="text-primary mt-1" size={20} />
                  <div>
                    <div className="font-medium text-foreground">TruckersMP Account</div>
                    <div className="text-muted-foreground">Valid account with clean record - <a href="https://truckersmp.com/register" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" data-testid="link-tmp-register">Register here</a></div>
                  </div>
                </div>
                <div className="flex items-start space-x-3" data-testid="requirement-1">
                  <CheckCircle className="text-primary mt-1" size={20} />
                  <div>
                    <div className="font-medium text-foreground">Discord Required</div>
                    <div className="text-muted-foreground">For communication and coordination - <a href="https://discord.gg/truckersmp" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" data-testid="link-discord-join">Join our Discord</a></div>
                  </div>
                </div>
                <div className="flex items-start space-x-3" data-testid="requirement-2">
                  <CheckCircle className="text-primary mt-1" size={20} />
                  <div>
                    <div className="font-medium text-foreground">Minimum Age: 16</div>
                    <div className="text-muted-foreground">Maturity and professionalism required</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3" data-testid="requirement-3">
                  <CheckCircle className="text-primary mt-1" size={20} />
                  <div>
                    <div className="font-medium text-foreground">Active Participation</div>
                    <div className="text-muted-foreground">Regular convoy attendance expected - <a href="#events" className="text-primary hover:underline" data-testid="link-events-req">View upcoming events</a></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Benefits</h3>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="p-4 card-gradient border border-border shadow-gradient" data-testid={`benefit-${index}`}>
                    <CardContent className="p-0">
                      <benefit.icon className="text-primary mb-2" size={20} />
                      <div className="font-medium text-foreground">{benefit.title}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
          
          <Card className="card-gradient border border-border shadow-gradient">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Application Form</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-foreground">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => updateFormData("firstName", e.target.value)}
                      className="bg-input border-border text-foreground"
                      required
                      data-testid="input-firstName"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-foreground">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => updateFormData("lastName", e.target.value)}
                      className="bg-input border-border text-foreground"
                      required
                      data-testid="input-lastName"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="truckersmpId" className="text-foreground">TruckersMP ID</Label>
                  <Input
                    id="truckersmpId"
                    placeholder="123456"
                    value={formData.truckersmpId}
                    onChange={(e) => updateFormData("truckersmpId", e.target.value)}
                    className="bg-input border-border text-foreground"
                    required
                    data-testid="input-truckersmpId"
                  />
                </div>
                
                <div>
                  <Label htmlFor="discordUsername" className="text-foreground">Discord Username</Label>
                  <Input
                    id="discordUsername"
                    placeholder="username#1234"
                    value={formData.discordUsername}
                    onChange={(e) => updateFormData("discordUsername", e.target.value)}
                    className="bg-input border-border text-foreground"
                    required
                    data-testid="input-discordUsername"
                  />
                </div>
                
                <div>
                  <Label htmlFor="ageRange" className="text-foreground">Age Range</Label>
                  <Select value={formData.ageRange} onValueChange={(value) => updateFormData("ageRange", value)}>
                    <SelectTrigger className="bg-input border-border text-foreground" data-testid="select-ageRange">
                      <SelectValue placeholder="Select age range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="16-20">16-20</SelectItem>
                      <SelectItem value="21-25">21-25</SelectItem>
                      <SelectItem value="26-30">26-30</SelectItem>
                      <SelectItem value="31+">31+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="previousExperience" className="text-foreground">Previous VTC Experience</Label>
                  <Textarea
                    id="previousExperience"
                    placeholder="Tell us about your previous virtual trucking experience..."
                    rows={4}
                    value={formData.previousExperience}
                    onChange={(e) => updateFormData("previousExperience", e.target.value)}
                    className="bg-input border-border text-foreground resize-none"
                    data-testid="textarea-previousExperience"
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agreeToRules"
                    checked={formData.agreeToRules}
                    onCheckedChange={(checked) => updateFormData("agreeToRules", checked as boolean)}
                    className="border-border"
                    data-testid="checkbox-agreeToRules"
                  />
                  <Label htmlFor="agreeToRules" className="text-sm text-muted-foreground">
                    I agree to the VTC rules and regulations
                  </Label>
                </div>
                
                <div className="bg-green-900/20 border border-green-600/30 rounded-lg p-4 mb-4">
                  <div className="flex items-center text-green-400">
                    <span className="mr-2">✅</span>
                    <span className="font-medium">Application Form is Live & Working!</span>
                  </div>
                  <p className="text-green-300/80 text-sm mt-1">Fill out all fields and submit - we review applications quickly.</p>
                </div>
                
                <div className="bg-blue-900/20 border border-blue-600/30 rounded-lg p-4 mb-4">
                  <h4 className="text-blue-300 font-semibold mb-2">🔗 Helpful Links</h4>
                  <div className="grid grid-cols-1 gap-2 text-sm">
                    <a href="https://truckersmp.com/register" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline" data-testid="link-register-tmp">📍 Create TruckersMP Account</a>
                    <a href="https://discord.gg/truckersmp" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline" data-testid="link-join-discord">💬 Join Highway Kings Discord</a>
                    <a href="https://docs.google.com/document/d/handbook" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline" data-testid="link-handbook">📖 Read Driver Handbook</a>
                    <a href="#contact" className="text-blue-400 hover:underline" data-testid="link-get-help">💬 Questions? Contact Us</a>
                  </div>
                </div>
                
                <Button
                  type="submit"
                  className="w-full button-gradient text-primary-foreground hover:opacity-90 py-4 text-lg font-semibold shadow-gradient border-0 animate-pulse"
                  disabled={applicationMutation.isPending}
                  data-testid="button-submit"
                >
                  <Send className="mr-2" size={20} />
                  {applicationMutation.isPending ? "✈️ Submitting Your Application..." : "🚛 Submit Application - Join Highway Kings!"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        )}
      </div>
    </section>
  );
}
