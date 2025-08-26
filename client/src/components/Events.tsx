import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Truck, GraduationCap, Download } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Event {
  id: string;
  title: string;
  description: string;
  eventDate: string;
  eventTime: string;
  route: string;
  eventType: string;
  attendeeCount: number;
  maxAttendees?: number;
}

export function Events() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: events, isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const joinEventMutation = useMutation({
    mutationFn: async (eventId: string) => {
      await apiRequest("POST", `/api/events/${eventId}/join`);
    },
    onSuccess: () => {
      toast({
        title: "Joined Event!",
        description: "You have successfully joined the event.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
    },
    onError: () => {
      toast({
        title: "Join Failed",
        description: "Unable to join event. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case "training":
        return GraduationCap;
      default:
        return Truck;
    }
  };

  const getEventBadgeColor = (eventType: string) => {
    switch (eventType) {
      case "training":
        return "bg-secondary/20 text-secondary";
      case "special":
        return "bg-accent/20 text-accent";
      default:
        return "bg-primary/20 text-primary";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <section id="events" className="py-20 bg-gradient-to-br from-muted via-background to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Events & Convoys</h2>
          <p className="text-xl text-muted-foreground">Join our upcoming events and convoy operations</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-foreground">Upcoming Events</h3>
                  <div className="flex space-x-2">
                    <Button variant="default" size="sm">This Week</Button>
                    <Button variant="outline" size="sm">This Month</Button>
                  </div>
                </div>
                
                {isLoading ? (
                  <div className="space-y-6">
                    {[...Array(2)].map((_, i) => (
                      <div key={i} className="border border-border rounded-lg p-6 animate-pulse">
                        <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
                        <div className="h-4 bg-muted rounded w-full mb-2"></div>
                        <div className="grid grid-cols-4 gap-4">
                          {[...Array(4)].map((_, j) => (
                            <div key={j} className="h-4 bg-muted rounded"></div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {events?.map((event) => {
                      const EventIcon = getEventIcon(event.eventType);
                      return (
                        <div key={event.id} className="border border-border rounded-lg p-6" data-testid={`event-${event.id}`}>
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="text-lg font-semibold text-foreground mb-2 flex items-center">
                                <EventIcon className="mr-2 text-primary" size={20} />
                                {event.title}
                              </h4>
                              <p className="text-muted-foreground">{event.description}</p>
                            </div>
                            <Badge className={getEventBadgeColor(event.eventType)}>
                              {event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1)}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-4">
                            <div className="flex items-center space-x-2">
                              <Calendar className="text-primary" size={16} />
                              <span className="text-muted-foreground">{formatDate(event.eventDate)}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="text-primary" size={16} />
                              <span className="text-muted-foreground">{event.eventTime}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="text-primary" size={16} />
                              <span className="text-muted-foreground">{event.route}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users className="text-primary" size={16} />
                              <span className="text-muted-foreground">
                                {event.attendeeCount} 
                                {event.maxAttendees ? ` / ${event.maxAttendees}` : ""} attendees
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex -space-x-2">
                              {[...Array(Math.min(4, event.attendeeCount))].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-8 h-8 rounded-full border-2 border-card flex items-center justify-center text-xs font-semibold text-white ${
                                    i % 3 === 0 ? 'bg-primary' : i % 3 === 1 ? 'bg-secondary' : 'bg-accent'
                                  }`}
                                >
                                  {i + 1}
                                </div>
                              ))}
                              {event.attendeeCount > 4 && (
                                <div className="w-8 h-8 bg-muted rounded-full border-2 border-card flex items-center justify-center text-muted-foreground text-xs">
                                  +{event.attendeeCount - 4}
                                </div>
                              )}
                            </div>
                            {isAuthenticated && (
                              <Button
                                onClick={() => joinEventMutation.mutate(event.id)}
                                disabled={joinEventMutation.isPending}
                                className="button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0"
                                data-testid={`button-join-${event.id}`}
                              >
                                {joinEventMutation.isPending ? "Joining..." : "Join Event"}
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Event Calendar</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-lg" data-testid="recurring-event-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-foreground text-sm">Weekly Convoy</div>
                        <div className="text-xs text-muted-foreground">Every Friday 20:00</div>
                      </div>
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                    </div>
                  </div>
                  <div className="p-3 bg-muted rounded-lg" data-testid="recurring-event-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-foreground text-sm">VTC Meeting</div>
                        <div className="text-xs text-muted-foreground">Monthly</div>
                      </div>
                      <div className="w-3 h-3 bg-secondary rounded-full"></div>
                    </div>
                  </div>
                  <div className="p-3 bg-muted rounded-lg" data-testid="recurring-event-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-foreground text-sm">Special Events</div>
                        <div className="text-xs text-muted-foreground">Seasonal</div>
                      </div>
                      <div className="w-3 h-3 bg-accent rounded-full"></div>
                    </div>
                  </div>
                </div>
                
                <Button className="w-full mt-4 button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0" data-testid="button-export-calendar">
                  <Download className="mr-2" size={16} />
                  Export Calendar
                </Button>
              </CardContent>
            </Card>
            
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Discord Events</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Join our Discord server for real-time event updates and notifications
                </p>
                <Button className="w-full bg-[#5865F2] text-white hover:bg-[#4752C4]" data-testid="button-discord">
                  <svg className="mr-2 w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                  </svg>
                  Join Discord Server
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
