import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  Truck, 
  Euro, 
  Calendar, 
  Star, 
  MapPin, 
  Flag, 
  Clock, 
  Users,
  TrendingUp,
  Award
} from "lucide-react";

interface UserStats {
  totalDeliveries: number;
  totalEarnings: number;
  onTimeRate: number;
}

interface Job {
  id: string;
  title: string;
  fromCity: string;
  toCity: string;
  cargoWeight: number;
  payment: number;
  priority: string;
  cargoType: string;
  status: string;
  driverId?: string;
}

interface Event {
  id: string;
  title: string;
  description: string;
  eventDate: string;
  eventTime: string;
  route: string;
  eventType: string;
  attendeeCount: number;
}

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: userStats, isLoading: statsLoading } = useQuery<UserStats>({
    queryKey: ["/api/user/stats"],
    enabled: isAuthenticated,
    retry: false,
  });

  const { data: userJobs, isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/user/jobs"],
    enabled: isAuthenticated,
    retry: false,
  });

  const { data: events } = useQuery<Event[]>({
    queryKey: ["/api/events"],
    enabled: isAuthenticated,
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Truck className="text-primary-foreground" size={24} />
          </div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const completedJobs = userJobs?.filter(job => job.status === "completed") || [];
  const activeJobs = userJobs?.filter(job => job.status === "assigned") || [];
  const upcomingEvents = events?.slice(0, 3) || [];

  return (
    <div className="min-h-screen hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {(user as any)?.firstName || (user as any)?.email?.split('@')[0] || "Driver"}!
          </h1>
          <p className="text-muted-foreground">
            Here's your Highway Kings VTC dashboard overview
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="card-gradient border border-border shadow-gradient" data-testid="stat-deliveries">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Total Deliveries</p>
                  <p className="text-2xl font-bold text-foreground">
                    {statsLoading ? (
                      <div className="h-8 w-16 bg-muted animate-pulse rounded"></div>
                    ) : (
                      userStats?.totalDeliveries || 0
                    )}
                  </p>
                </div>
                <div className="w-12 h-12 primary-gradient rounded-lg flex items-center justify-center shadow-gradient opacity-80">
                  <Truck className="text-primary" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-gradient border border-border shadow-gradient" data-testid="stat-earnings">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Total Earnings</p>
                  <p className="text-2xl font-bold text-foreground">
                    {statsLoading ? (
                      <div className="h-8 w-20 bg-muted animate-pulse rounded"></div>
                    ) : (
                      `€${userStats?.totalEarnings?.toLocaleString() || 0}`
                    )}
                  </p>
                </div>
                <div className="w-12 h-12 secondary-gradient rounded-lg flex items-center justify-center shadow-gradient opacity-80">
                  <Euro className="text-secondary" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-gradient border border-border shadow-gradient" data-testid="stat-ontime">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">On-Time Rate</p>
                  <p className="text-2xl font-bold text-foreground">
                    {statsLoading ? (
                      <div className="h-8 w-16 bg-muted animate-pulse rounded"></div>
                    ) : (
                      `${userStats?.onTimeRate || 100}%`
                    )}
                  </p>
                </div>
                <div className="w-12 h-12 accent-gradient rounded-lg flex items-center justify-center shadow-gradient opacity-80">
                  <Star className="text-accent" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Jobs */}
          <div className="lg:col-span-2">
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-foreground">Active Jobs</h2>
                  <Badge variant="secondary" data-testid="active-jobs-count">
                    {activeJobs.length} active
                  </Badge>
                </div>

                {jobsLoading ? (
                  <div className="space-y-4">
                    {[...Array(2)].map((_, i) => (
                      <div key={i} className="border border-border rounded-lg p-4 animate-pulse">
                        <div className="h-6 bg-muted rounded w-1/3 mb-2"></div>
                        <div className="h-4 bg-muted rounded w-full"></div>
                      </div>
                    ))}
                  </div>
                ) : activeJobs.length === 0 ? (
                  <div className="text-center py-8" data-testid="no-active-jobs">
                    <Truck className="mx-auto text-muted-foreground mb-4" size={48} />
                    <p className="text-muted-foreground">No active jobs</p>
                    <p className="text-sm text-muted-foreground">Check the jobs board for new assignments</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {activeJobs.map((job) => (
                      <div
                        key={job.id}
                        className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                        data-testid={`active-job-${job.id}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-medium text-foreground mb-2">{job.title}</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <MapPin size={14} className="mr-2" />
                                From: {job.fromCity}
                              </div>
                              <div className="flex items-center">
                                <Flag size={14} className="mr-2" />
                                To: {job.toCity}
                              </div>
                            </div>
                          </div>
                          <Badge className="bg-primary/20 text-primary">
                            €{job.payment.toLocaleString()}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Completed Jobs */}
            <Card className="bg-card border border-border mt-6">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground mb-6">Recent Completions</h2>
                {completedJobs.length === 0 ? (
                  <div className="text-center py-6" data-testid="no-completed-jobs">
                    <Award className="mx-auto text-muted-foreground mb-2" size={32} />
                    <p className="text-muted-foreground">No completed jobs yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {completedJobs.slice(0, 5).map((job) => (
                      <div
                        key={job.id}
                        className="flex items-center justify-between p-3 bg-muted rounded-lg"
                        data-testid={`completed-job-${job.id}`}
                      >
                        <div>
                          <p className="font-medium text-foreground text-sm">{job.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {job.fromCity} → {job.toCity}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-secondary">€{job.payment.toLocaleString()}</p>
                          <Badge variant="outline" className="text-xs">Completed</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Performance Metrics */}
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Performance</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Rank</span>
                    <Badge className="bg-primary/20 text-primary">Professional</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Experience</span>
                    <span className="font-semibold text-foreground">Senior Driver</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Reputation</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-secondary fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Upcoming Events</h3>
                {upcomingEvents.length === 0 ? (
                  <div className="text-center py-4" data-testid="no-upcoming-events">
                    <Calendar className="mx-auto text-muted-foreground mb-2" size={32} />
                    <p className="text-muted-foreground text-sm">No upcoming events</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {upcomingEvents.map((event) => (
                      <div
                        key={event.id}
                        className="p-3 bg-muted rounded-lg"
                        data-testid={`upcoming-event-${event.id}`}
                      >
                        <h4 className="font-medium text-foreground text-sm">{event.title}</h4>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                          <Clock size={12} className="mr-1" />
                          {new Date(event.eventDate).toLocaleDateString()} at {event.eventTime}
                        </div>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Users size={12} className="mr-1" />
                          {event.attendeeCount} attendees
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button 
                    className="w-full justify-start button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0"
                    data-testid="button-browse-jobs"
                    onClick={() => window.location.href = '/#jobs'}
                  >
                    <Truck className="mr-2" size={16} />
                    Browse Jobs
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    data-testid="button-view-events"
                    onClick={() => window.location.href = '/#events'}
                  >
                    <Calendar className="mr-2" size={16} />
                    View Events
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    data-testid="button-driver-stats"
                  >
                    <TrendingUp className="mr-2" size={16} />
                    Driver Statistics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
