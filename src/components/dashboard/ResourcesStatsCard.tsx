
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Server, HardDrive, Database } from "lucide-react";

const resourceStats = [
  {
    title: "Total VMs",
    value: 138,
    change: "+12%",
    icon: Server,
    positive: true,
  },
  // {
  //   title: "Storage (TB)",
  //   value: 4.3,
  //   change: "+8%",
  //   icon: HardDrive,
  //   positive: true,
  // },
  // {
  //   title: "Databases",
  //   value: 24,
  //   change: "-3%",
  //   icon: Database,
  //   positive: false,
  // },
  {
    title: "Cloud Services",
    value: 56,
    change: "+5%",
    icon: Cloud,
    positive: true,
  },
];

export function ResourcesStatsCard() {
  return (
    <Card className="col-span-2 lg:col-span-2">
      <CardHeader>
        <CardTitle>Resource Stats</CardTitle>
        <CardDescription>Resource utilization metrics</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {resourceStats.map((stat) => (
            <div
              key={stat.title}
              className="flex items-center space-x-4 rounded-md border p-4"
            >
              <div className="bg-primary/10 p-2 rounded-md">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-bold">{stat.value}</h3>
                  <span className={`text-xs ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
