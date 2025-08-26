import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Filter, MapPin, Flag, Weight, Euro, Package, Fuel, Car } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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

interface Driver {
  id: string;
  firstName: string;
  lastName: string;
  totalDeliveries: number;
  totalEarnings: number;
}

export function JobsBoard() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("available");

  const { data: jobs, isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs", statusFilter],
  });

  const { data: topDrivers } = useQuery<Driver[]>({
    queryKey: ["/api/drivers/top"],
  });

  const assignJobMutation = useMutation({
    mutationFn: async (jobId: string) => {
      await apiRequest("POST", `/api/jobs/${jobId}/assign`);
    },
    onSuccess: () => {
      toast({
        title: "Job Assigned!",
        description: "The job has been assigned to you successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
    },
    onError: () => {
      toast({
        title: "Assignment Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const getCargoIcon = (cargoType: string) => {
    switch (cargoType.toLowerCase()) {
      case "fuel":
        return Fuel;
      case "car":
        return Car;
      default:
        return Package;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-primary/20 text-primary";
      case "urgent":
        return "bg-accent/20 text-accent";
      default:
        return "bg-secondary/20 text-secondary";
    }
  };

  return (
    <section id="jobs" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Jobs Board</h2>
          <p className="text-xl text-muted-foreground">Current delivery assignments and opportunities</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-foreground">Available Jobs</h3>
                  <Button variant="outline" size="sm" data-testid="button-filter">
                    <Filter size={16} className="mr-2" />
                    Filter
                  </Button>
                </div>
                
                {jobsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="border border-border rounded-lg p-4 animate-pulse">
                        <div className="h-6 bg-muted rounded w-1/3 mb-2"></div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="h-4 bg-muted rounded"></div>
                          <div className="h-4 bg-muted rounded"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {jobs?.map((job) => {
                      const CargoIcon = getCargoIcon(job.cargoType);
                      return (
                        <div
                          key={job.id}
                          className="border border-border rounded-lg p-4 hover:bg-muted transition-colors"
                          data-testid={`job-${job.id}`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                                  <CargoIcon size={16} className="text-secondary-foreground" />
                                </div>
                                <h4 className="font-medium text-foreground">{job.title}</h4>
                                <Badge className={getPriorityColor(job.priority)}>
                                  {job.priority.charAt(0).toUpperCase() + job.priority.slice(1)} Priority
                                </Badge>
                              </div>
                              <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center">
                                  <MapPin size={14} className="mr-2" />
                                  From: {job.fromCity}
                                </div>
                                <div className="flex items-center">
                                  <Flag size={14} className="mr-2" />
                                  To: {job.toCity}
                                </div>
                                <div className="flex items-center">
                                  <Weight size={14} className="mr-2" />
                                  Cargo: {job.cargoWeight}t
                                </div>
                                <div className="flex items-center">
                                  <Euro size={14} className="mr-2" />
                                  Payment: €{job.payment.toLocaleString()}
                                </div>
                              </div>
                            </div>
                            {isAuthenticated && job.status === "available" && (
                              <Button
                                onClick={() => assignJobMutation.mutate(job.id)}
                                disabled={assignJobMutation.isPending}
                                className="button-gradient text-primary-foreground hover:opacity-90 shadow-gradient border-0"
                                size="sm"
                                data-testid={`button-accept-${job.id}`}
                              >
                                {assignJobMutation.isPending ? "Assigning..." : "Accept Job"}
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
                <h3 className="text-xl font-semibold text-foreground mb-4">Top Drivers</h3>
                <div className="space-y-4">
                  {topDrivers?.slice(0, 3).map((driver, index) => (
                    <div key={driver.id} className="flex items-center space-x-3" data-testid={`top-driver-${index}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                        index === 0 ? 'bg-primary' : index === 1 ? 'bg-secondary' : 'bg-accent'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">
                          {driver.firstName} {driver.lastName}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {driver.totalDeliveries} deliveries
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-secondary">
                          €{driver.totalEarnings.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-gradient border border-border shadow-gradient">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Jobs Available</span>
                    <span className="font-semibold text-foreground" data-testid="stat-jobs-available">
                      {jobs?.filter(j => j.status === "available").length || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Active Drivers</span>
                    <span className="font-semibold text-foreground" data-testid="stat-active-drivers">
                      {topDrivers?.length || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">This Month</span>
                    <span className="font-semibold text-secondary" data-testid="stat-monthly-deliveries">
                      1,247
                    </span>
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
