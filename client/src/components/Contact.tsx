import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Globe, Send, Truck } from "lucide-react";

export function Contact() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle contact form submission
    console.log("Contact form submitted:", contactForm);
  };

  const updateContactForm = (field: keyof typeof contactForm, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <section id="contact" className="py-20 bg-gradient-to-br from-muted via-background to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Get In Touch</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Ready to join Highway Kings VTC or have questions about our operations? 
                Contact us through any of these channels.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4" data-testid="contact-discord">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <svg className="text-primary-foreground" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Discord Server</h4>
                    <p className="text-muted-foreground">Join our community for real-time chat</p>
                    <a href="https://discord.gg/truckersmp" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" data-testid="link-discord-contact">discord.gg/highwaykings</a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-email">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                    <Mail className="text-secondary-foreground" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Email</h4>
                    <p className="text-muted-foreground">For official inquiries and support</p>
                    <a href="mailto:info@highwaykings.eu" className="text-primary hover:underline">
                      info@highwaykings.eu
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-truckersmp">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <Globe className="text-accent-foreground" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">TruckersMP Profile</h4>
                    <p className="text-muted-foreground">View our official VTC page</p>
                    <a href="https://truckersmp.com/vtc/1234" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" data-testid="link-truckersmp-contact">
                      truckersmp.com/vtc/highwaykings
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-6">Quick Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contact-name" className="text-foreground">Name</Label>
                      <Input
                        id="contact-name"
                        placeholder="Your name"
                        value={contactForm.name}
                        onChange={(e) => updateContactForm("name", e.target.value)}
                        className="bg-input border-border text-foreground"
                        required
                        data-testid="input-contact-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-email" className="text-foreground">Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="your@email.com"
                        value={contactForm.email}
                        onChange={(e) => updateContactForm("email", e.target.value)}
                        className="bg-input border-border text-foreground"
                        required
                        data-testid="input-contact-email"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="contact-subject" className="text-foreground">Subject</Label>
                    <Select value={contactForm.subject} onValueChange={(value) => updateContactForm("subject", value)}>
                      <SelectTrigger className="bg-input border-border text-foreground" data-testid="select-contact-subject">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="application">Driver Application</SelectItem>
                        <SelectItem value="partnership">Partnership</SelectItem>
                        <SelectItem value="support">Technical Support</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="contact-message" className="text-foreground">Message</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Your message..."
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => updateContactForm("message", e.target.value)}
                      className="bg-input border-border text-foreground resize-none"
                      required
                      data-testid="textarea-contact-message"
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full button-gradient text-primary-foreground hover:opacity-90 py-4 font-semibold shadow-gradient border-0"
                    data-testid="button-send-message"
                  >
                    <Send className="mr-2" size={20} />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="card-gradient border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 primary-gradient rounded-lg flex items-center justify-center shadow-gradient">
                  <Truck className="text-primary-foreground" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Highway Kings VTC</h3>
                  <p className="text-sm text-muted-foreground">Delivering Excellence</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Europe's premier virtual trucking company, committed to professional service 
                and community excellence since 2019.
              </p>
              <div className="flex space-x-4">
                <a href="https://discord.gg/truckersmp" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors" data-testid="social-discord">
                  <svg className="text-primary-foreground" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                  </svg>
                </a>
                <a href="https://twitter.com/highwaykingsvtc" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors" data-testid="social-twitter">
                  <svg className="text-primary-foreground" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="https://youtube.com/@highwaykingsvtc" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors" data-testid="social-youtube">
                  <svg className="text-primary-foreground" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><button onClick={() => document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors text-left" data-testid="footer-link-application">Driver Application</button></li>
                <li><button onClick={() => document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors text-left" data-testid="footer-link-jobs">Jobs Board</button></li>
                <li><button onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors text-left" data-testid="footer-link-events">Events Calendar</button></li>
                <li><button onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors text-left" data-testid="footer-link-gallery">Gallery</button></li>
                <li><a href="https://docs.google.com/document/d/rules" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="footer-link-rules">VTC Rules</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="https://truckersmp.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="footer-link-truckersmp">TruckersMP</a></li>
                <li><a href="https://docs.google.com/document/d/handbook" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="footer-link-handbook">Driver Handbook</a></li>
                <li><a href="https://docs.google.com/document/d/training" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="footer-link-training">Training Materials</a></li>
                <li><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors text-left" data-testid="footer-link-support">Support Center</button></li>
                <li><a href="https://developers.truckersmp.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="footer-link-api">API Documentation</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Highway Kings VTC. All rights reserved. | TruckersMP Verified Company
            </p>
            <div className="flex space-x-6 text-sm text-muted-foreground mt-4 md:mt-0">
              <a href="https://docs.google.com/document/d/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="footer-link-privacy">Privacy Policy</a>
              <a href="https://docs.google.com/document/d/terms" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="footer-link-terms">Terms of Service</a>
              <a href="https://docs.google.com/document/d/cookies" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-testid="footer-link-cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
