
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Search, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface VMData {
  id: string;
  name: string;
  status: "running" | "stopped" | "terminated";
  instance: string;
  region: string;
  cloud: "AWS" | "GCP" | "Azure";
  tags: Record<string, string>;
  ip: string;
  cpu: number;
  memory: number;
  storage: number;
}

// Mock VM data
const mockVMData: VMData[] = [
];

export default function VMs() {
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [vms, setVMs] = useState(mockVMData);

  const handleRefresh = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setVMs(mockVMData);
      setIsLoading(false);
      toast.success("VM data refreshed successfully");
    }, 1500);
  };

  // Filter VMs based on search term
  const filteredVMs = vms.filter(vm => 
    vm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vm.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vm.ip.includes(searchTerm)
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running": return "bg-green-500";
      case "stopped": return "bg-yellow-500";
      case "terminated": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getCloudColor = (cloud: string) => {
    switch (cloud) {
      case "AWS": return "bg-aws";
      case "GCP": return "bg-gcp";
      case "Azure": return "bg-azure";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Virtual Machines</h1>
        <p className="text-muted-foreground">
          View and manage VMs from Server Inventory Tool
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Server Inventory</CardTitle>
            <CardDescription>
              Virtual machines across all cloud providers
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search VMs..." 
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button 
              variant="outline" 
              onClick={handleRefresh} 
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {filteredVMs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Server className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium">No VMs found</h3>
              <p className="text-muted-foreground">
                No virtual machines match your search criteria
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name / ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Cloud</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>IP</TableHead>
                    <TableHead>Instance</TableHead>
                    <TableHead>Resources</TableHead>
                    <TableHead>Project</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVMs.map((vm) => (
                    <TableRow key={vm.id}>
                      <TableCell>
                        <div className="font-medium">{vm.name}</div>
                        <div className="text-xs text-muted-foreground">{vm.id}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(vm.status)}`} />
                          <span className="capitalize">{vm.status}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getCloudColor(vm.cloud)}`} />
                          <span>{vm.cloud}</span>
                        </div>
                      </TableCell>
                      <TableCell>{vm.region}</TableCell>
                      <TableCell>{vm.ip}</TableCell>
                      <TableCell>{vm.instance}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-xs">CPU: {vm.cpu} vCPU</span>
                          <span className="text-xs">RAM: {vm.memory} GB</span>
                          <span className="text-xs">Storage: {vm.storage} GB</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {vm.tags.Project ? (
                          <Badge variant="outline">{vm.tags.Project}</Badge>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
