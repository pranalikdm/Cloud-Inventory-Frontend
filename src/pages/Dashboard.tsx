
import { CostOverviewCard } from "@/components/dashboard/CostOverviewCard";
import { CostBreakdownCard } from "@/components/dashboard/CostBreakdownCard";
import { ServiceCostsCard } from "@/components/dashboard/ServiceCostsCard";
import { ResourcesStatsCard } from "@/components/dashboard/ResourcesStatsCard";

export default function Dashboard() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your multi-cloud billing and resources
        </p>
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
        <CostOverviewCard />
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ServiceCostsCard />
        <CostBreakdownCard />
      </div>
      
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
        <ResourcesStatsCard />
      </div>
    </div>
  );
}
