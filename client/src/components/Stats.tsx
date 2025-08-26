import { useQuery } from "@tanstack/react-query";
import { Users, Truck, MapPin, Calendar } from "lucide-react";

interface CompanyStats {
  totalDrivers: number;
  totalDeliveries: number;
  totalDistance: number;
  totalEvents: number;
}

export function Stats() {
  const { data: stats, isLoading } = useQuery<CompanyStats>({
    queryKey: ["/api/stats"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-muted-foreground/20 rounded-full mx-auto mb-4 animate-pulse"></div>
                <div className="h-8 w-16 bg-muted-foreground/20 rounded mx-auto mb-2 animate-pulse"></div>
                <div className="h-4 w-24 bg-muted-foreground/20 rounded mx-auto animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!stats) return null;

  return (
    <section className="py-16 bg-gradient-to-br from-muted via-background to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center" data-testid="stat-members">
            <div className="w-16 h-16 primary-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-gradient">
              <Users className="text-primary-foreground" size={24} />
            </div>
            <div className="text-3xl font-bold text-foreground">{stats.totalDrivers}</div>
            <div className="text-muted-foreground">Active Members</div>
          </div>
          
          <div className="text-center" data-testid="stat-total-deliveries">
            <div className="w-16 h-16 secondary-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-gradient">
              <Truck className="text-secondary-foreground" size={24} />
            </div>
            <div className="text-3xl font-bold text-foreground">{stats.totalDeliveries.toLocaleString()}</div>
            <div className="text-muted-foreground">Total Deliveries</div>
          </div>
          
          <div className="text-center" data-testid="stat-distance">
            <div className="w-16 h-16 accent-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-gradient">
              <MapPin className="text-accent-foreground" size={24} />
            </div>
            <div className="text-3xl font-bold text-foreground">{(stats.totalDistance / 1000000).toFixed(1)}M</div>
            <div className="text-muted-foreground">KM Driven</div>
          </div>
          
          <div className="text-center" data-testid="stat-convoys">
            <div className="w-16 h-16 primary-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-gradient">
              <Calendar className="text-primary-foreground" size={24} />
            </div>
            <div className="text-3xl font-bold text-foreground">{stats.totalEvents}</div>
            <div className="text-muted-foreground">Convoys Organized</div>
          </div>
        </div>
      </div>
    </section>
  );
}
