
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Search, Network as NetworkIcon, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface VPC {
  id: string;
  name: string;
  cidr: string;
  region: string;
  cloud: "AWS" | "GCP" | "Azure";
  subnets: number;
  instances: number;
  tags: Record<string, string>;
}

interface Subnet {
  id: string;
  name: string;
  cidr: string;
  vpc: string;
  az: string;
  cloud: "AWS" | "GCP" | "Azure";
  public: boolean;
  instances: number;
  tags: Record<string, string>;
}

// Mock network data
const mockVPCs: VPC[] = [
  {
    id: "vpc-0ad90d308c423b2a1",
    name: "prod-vpc",
    cidr: "10.0.0.0/16",
    region: "us-east-1",
    cloud: "AWS",
    subnets: 4,
    instances: 12,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "vpc-1238723d9f8a",
    name: "analytics-vpc",
    cidr: "10.1.0.0/16",
    region: "us-central1",
    cloud: "GCP",
    subnets: 3,
    instances: 6,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "vnet-87654abc",
    name: "web-vnet",
    cidr: "172.16.0.0/16",
    region: "East US",
    cloud: "Azure",
    subnets: 2,
    instances: 4,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
];

const mockSubnets: Subnet[] = [
  {
    id: "subnet-0a9d12ce81fc2df7b",
    name: "prod-vpc-public1",
    cidr: "10.0.1.0/24",
    vpc: "prod-vpc",
    az: "us-east-1a",
    cloud: "AWS",
    public: true,
    instances: 3,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "subnet-0b8f2e7d9c3a1d5e4",
    name: "prod-vpc-public2",
    cidr: "10.0.2.0/24",
    vpc: "prod-vpc",
    az: "us-east-1b",
    cloud: "AWS",
    public: true,
    instances: 4,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "subnet-0c7d3b5a2e1f9g8h6",
    name: "prod-vpc-private1",
    cidr: "10.0.3.0/24",
    vpc: "prod-vpc",
    az: "us-east-1a",
    cloud: "AWS",
    public: false,
    instances: 2,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "subnet-0d6c4b5a3e2f1g9h7",
    name: "prod-vpc-private2",
    cidr: "10.0.4.0/24",
    vpc: "prod-vpc",
    az: "us-east-1b",
    cloud: "AWS",
    public: false,
    instances: 3,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "subnet-123abc456",
    name: "analytics-subnet-1",
    cidr: "10.1.0.0/24",
    vpc: "analytics-vpc",
    az: "us-central1-a",
    cloud: "GCP",
    public: true,
    instances: 2,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "subnet-789def123",
    name: "analytics-subnet-2",
    cidr: "10.1.1.0/24",
    vpc: "analytics-vpc",
    az: "us-central1-b",
    cloud: "GCP",
    public: false,
    instances: 4,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "subnet-456ghi789",
    name: "web-subnet-public",
    cidr: "172.16.1.0/24",
    vpc: "web-vnet",
    az: "East US",
    cloud: "Azure",
    public: true,
    instances: 2,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
  {
    id: "subnet-101jkl202",
    name: "web-subnet-private",
    cidr: "172.16.2.0/24",
    vpc: "web-vnet",
    az: "East US",
    cloud: "Azure",
    public: false,
    instances: 2,
    tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" }
  },
];

export default function Network() {
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [vpcs, setVPCs] = useState(mockVPCs);
  const [subnets, setSubnets] = useState(mockSubnets);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVPCs(mockVPCs);
      setSubnets(mockSubnets);
      setIsLoading(false);
      toast.success("Network data refreshed successfully");
    }, 1500);
  };

  // Filter VPCs based on search term
  const filteredVPCs = vpcs.filter(vpc => 
    vpc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vpc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vpc.cidr.includes(searchTerm)
  );

  // Filter subnets based on search term
  const filteredSubnets = subnets.filter(subnet => 
    subnet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    subnet.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    subnet.cidr.includes(searchTerm) ||
    subnet.vpc.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <h1 className="text-3xl font-bold tracking-tight">Network</h1>
        <p className="text-muted-foreground">
          View and manage network resources from CIDR Tool
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Network Resources</CardTitle>
            <CardDescription>
              VPCs, Subnets and CIDR blocks across cloud providers
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search networks..." 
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
          <Tabs defaultValue="vpcs">
            <TabsList className="mb-4">
              <TabsTrigger value="vpcs" className="flex items-center gap-2">
                <NetworkIcon className="h-4 w-4" />
                VPCs/VNets
                <Badge variant="outline" className="ml-1">{filteredVPCs.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="subnets" className="flex items-center gap-2">
                <Wifi className="h-4 w-4" />
                Subnets
                <Badge variant="outline" className="ml-1">{filteredSubnets.length}</Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="vpcs">
              {filteredVPCs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <NetworkIcon className="h-12 w-12 text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No VPCs found</h3>
                  <p className="text-muted-foreground">
                    No VPCs match your search criteria
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name / ID</TableHead>
                        <TableHead>CIDR</TableHead>
                        <TableHead>Cloud</TableHead>
                        <TableHead>Region</TableHead>
                        <TableHead>Subnets</TableHead>
                        <TableHead>Instances</TableHead>
                        <TableHead>Project</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredVPCs.map((vpc) => (
                        <TableRow key={vpc.id}>
                          <TableCell>
                            <div className="font-medium">{vpc.name}</div>
                            <div className="text-xs text-muted-foreground">{vpc.id}</div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{vpc.cidr}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${getCloudColor(vpc.cloud)}`} />
                              <span>{vpc.cloud}</span>
                            </div>
                          </TableCell>
                          <TableCell>{vpc.region}</TableCell>
                          <TableCell>{vpc.subnets}</TableCell>
                          <TableCell>{vpc.instances}</TableCell>
                          <TableCell>
                            {vpc.tags.Project ? (
                              <Badge variant="outline">{vpc.tags.Project}</Badge>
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
            </TabsContent>

            <TabsContent value="subnets">
              {filteredSubnets.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <Wifi className="h-12 w-12 text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium">No subnets found</h3>
                  <p className="text-muted-foreground">
                    No subnets match your search criteria
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name / ID</TableHead>
                        <TableHead>CIDR</TableHead>
                        <TableHead>VPC/VNet</TableHead>
                        <TableHead>Cloud</TableHead>
                        <TableHead>Availability Zone</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Instances</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSubnets.map((subnet) => (
                        <TableRow key={subnet.id}>
                          <TableCell>
                            <div className="font-medium">{subnet.name}</div>
                            <div className="text-xs text-muted-foreground">{subnet.id}</div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{subnet.cidr}</Badge>
                          </TableCell>
                          <TableCell>{subnet.vpc}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${getCloudColor(subnet.cloud)}`} />
                              <span>{subnet.cloud}</span>
                            </div>
                          </TableCell>
                          <TableCell>{subnet.az}</TableCell>
                          <TableCell>
                            <Badge variant={subnet.public ? "default" : "secondary"}>
                              {subnet.public ? "Public" : "Private"}
                            </Badge>
                          </TableCell>
                          <TableCell>{subnet.instances}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
