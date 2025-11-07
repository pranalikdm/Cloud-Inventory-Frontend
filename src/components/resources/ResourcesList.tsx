
// import { useState } from "react";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";
// import { RefreshCw } from "lucide-react";
// import { Button } from "@/components/ui/button";

// interface Resource {
//   id: string;
//   name: string;
//   type: string;
//   region: string;
//   tags: Record<string, string>;
//   cost: number;
// }

// // Mock data for each cloud provider
// const awsResources: Resource[] = [
//   {
//     id: "i-09834bce2a91e37ac",
//     name: "app-server-prod",
//     type: "EC2 Instance",
//     region: "us-east-1",
//     tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" },
//     cost: 142.50,
//   },
//   {
//     id: "i-07521fed1a384cbf2",
//     name: "db-server-prod",
//     type: "RDS Instance",
//     region: "us-east-1",
//     tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" },
//     cost: 217.80,
//   },
//   {
//     id: "s3-app-storage",
//     name: "app-storage-bucket",
//     type: "S3 Bucket",
//     region: "us-east-1",
//     tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" },
//     cost: 34.20,
//   },
// ];

// const gcpResources: Resource[] = [
//   {
//     id: "gcp-vm-123",
//     name: "analytics-server",
//     type: "Compute Instance",
//     region: "us-central1",
//     tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" },
//     cost: 97.40,
//   },
//   {
//     id: "gcp-storage-456",
//     name: "data-lake-storage",
//     type: "Cloud Storage",
//     region: "us-central1",
//     tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" },
//     cost: 76.50,
//   },
// ];

// const azureResources: Resource[] = [
//   {
//     id: "azure-vm-789",
//     name: "web-server",
//     type: "Virtual Machine",
//     region: "East US",
//     tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" },
//     cost: 85.25,
//   },
//   {
//     id: "azure-db-012",
//     name: "sql-database",
//     type: "SQL Database",
//     region: "East US",
//     tags: { Project: "24-CPR-8532", Client: "hdfc", Owner: "Amey Narvekar" },
//     cost: 128.70,
//   },
// ];

// interface ResourcesListProps {
//   tags: Record<string, string>;
// }

// export function ResourcesList({ tags }: ResourcesListProps) {
//   const [isLoading, setIsLoading] = useState(false);

//   // Filter resources based on tags
//   const filterResources = (resources: Resource[]) => {
//     if (Object.keys(tags).length === 0) return resources;
    
//     return resources.filter((resource) => {
//       return Object.entries(tags).every(([key, value]) => {
//         return resource.tags[key]?.toLowerCase().includes(value.toLowerCase());
//       });
//     });
//   };

//   const filteredAws = filterResources(awsResources);
//   const filteredGcp = filterResources(gcpResources);
//   const filteredAzure = filterResources(azureResources);

//   const handleRefresh = () => {
//     setIsLoading(true);
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 1500);
//   };

//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 2,
//     }).format(value);
//   };

//   return (
//     <Card>
//       <CardHeader className="flex flex-row items-center justify-between">
//         <div>
//           <CardTitle>Cloud Resources</CardTitle>
//           <CardDescription>
//             Resources filtered by selected tags
//           </CardDescription>
//         </div>
//         <Button 
//           variant="outline" 
//           size="sm" 
//           onClick={handleRefresh} 
//           disabled={isLoading}
//         >
//           <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
//           Refresh
//         </Button>
//       </CardHeader>
//       <CardContent>
//         <Tabs defaultValue="aws">
//           <TabsList className="mb-4 w-full justify-start">
//             <TabsTrigger value="aws" className="flex items-center gap-2">
//               <div className="w-3 h-3 rounded-full bg-aws" />
//               AWS
//               <Badge variant="outline" className="ml-1">{filteredAws.length}</Badge>
//             </TabsTrigger>
//             <TabsTrigger value="gcp" className="flex items-center gap-2">
//               <div className="w-3 h-3 rounded-full bg-gcp" />
//               GCP
//               <Badge variant="outline" className="ml-1">{filteredGcp.length}</Badge>
//             </TabsTrigger>
//             <TabsTrigger value="azure" className="flex items-center gap-2">
//               <div className="w-3 h-3 rounded-full bg-azure" />
//               Azure
//               <Badge variant="outline" className="ml-1">{filteredAzure.length}</Badge>
//             </TabsTrigger>
//           </TabsList>

//           <TabsContent value="aws">
//             <ResourceTable resources={filteredAws} providerColor="#FF9900" />
//           </TabsContent>
//           <TabsContent value="gcp">
//             <ResourceTable resources={filteredGcp} providerColor="#4285F4" />
//           </TabsContent>
//           <TabsContent value="azure">
//             <ResourceTable resources={filteredAzure} providerColor="#0078D4" />
//           </TabsContent>
//         </Tabs>
//       </CardContent>
//     </Card>
//   );
// }

// interface ResourceTableProps {
//   resources: Resource[];
//   providerColor: string;
// }

// function ResourceTable({ resources, providerColor }: ResourceTableProps) {
//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 2,
//     }).format(value);
//   };

//   if (resources.length === 0) {
//     return (
//       <div className="py-8 text-center text-muted-foreground">
//         No resources match the current filters
//       </div>
//     );
//   }

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full border-collapse">
//         <thead>
//           <tr className="border-b">
//             <th className="text-left py-2 px-4 font-medium text-muted-foreground">Name</th>
//             <th className="text-left py-2 px-4 font-medium text-muted-foreground">Type</th>
//             <th className="text-left py-2 px-4 font-medium text-muted-foreground">Region</th>
//             <th className="text-left py-2 px-4 font-medium text-muted-foreground">Tags</th>
//             <th className="text-right py-2 px-4 font-medium text-muted-foreground">Monthly Cost</th>
//           </tr>
//         </thead>
//         <tbody>
//           {resources.map((resource) => (
//             <tr key={resource.id} className="border-b hover:bg-muted/50">
//               <td className="py-3 px-4">
//                 <div className="flex items-center gap-2">
//                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: providerColor }} />
//                   <span className="font-medium">{resource.name}</span>
//                 </div>
//                 <div className="text-xs text-muted-foreground">{resource.id}</div>
//               </td>
//               <td className="py-3 px-4">{resource.type}</td>
//               <td className="py-3 px-4">{resource.region}</td>
//               <td className="py-3 px-4">
//                 <div className="flex flex-wrap gap-1">
//                   {Object.entries(resource.tags).map(([key, value]) => (
//                     <Badge key={key} variant="outline" className="text-xs">
//                       {key}:{value}
//                     </Badge>
//                   ))}
//                 </div>
//               </td>
//               <td className="py-3 px-4 text-right font-medium">{formatCurrency(resource.cost)}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Resource {
  id: string;
  name: string;
  type: string;
  region: string;
  cost: number;
}

const awsResources: Resource[] = [
  {
    id: "i-09834bce2a91e37ac",
    name: "app-server-prod",
    type: "EC2 Instance",
    region: "us-east-1",
    cost: 142.50,
  },
  {
    id: "i-07521fed1a384cbf2",
    name: "db-server-prod",
    type: "RDS Instance",
    region: "us-east-1",
    cost: 217.80,
  },
  {
    id: "s3-app-storage",
    name: "app-storage-bucket",
    type: "S3 Bucket",
    region: "us-east-1",
    cost: 34.20,
  },
];

const gcpResources: Resource[] = [
  {
    id: "gcp-vm-123",
    name: "analytics-server",
    type: "Compute Instance",
    region: "us-central1",
    cost: 97.40,
  },
  {
    id: "gcp-storage-456",
    name: "data-lake-storage",
    type: "Cloud Storage",
    region: "us-central1",
    cost: 76.50,
  },
];

const azureResources: Resource[] = [
  {
    id: "azure-vm-789",
    name: "web-server",
    type: "Virtual Machine",
    region: "East US",
    cost: 85.25,
  },
  {
    id: "azure-db-012",
    name: "sql-database",
    type: "SQL Database",
    region: "East US",
    cost: 128.70,
  },
];

export function ResourcesList() {
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Cloud Resources</CardTitle>
          <CardDescription>All cloud resources by provider</CardDescription>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleRefresh} 
          disabled={isLoading}
        >
          <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="aws">
          <TabsList className="mb-4 w-full justify-start">
            <TabsTrigger value="aws" className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-aws" />
              AWS
              <Badge variant="outline" className="ml-1">{awsResources.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="gcp" className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gcp" />
              GCP
              <Badge variant="outline" className="ml-1">{gcpResources.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="azure" className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-azure" />
              Azure
              <Badge variant="outline" className="ml-1">{azureResources.length}</Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="aws">
            <ResourceTable resources={awsResources} providerColor="#FF9900" />
          </TabsContent>
          <TabsContent value="gcp">
            <ResourceTable resources={gcpResources} providerColor="#4285F4" />
          </TabsContent>
          <TabsContent value="azure">
            <ResourceTable resources={azureResources} providerColor="#0078D4" />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

interface ResourceTableProps {
  resources: Resource[];
  providerColor: string;
}

function ResourceTable({ resources, providerColor }: ResourceTableProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  if (resources.length === 0) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        No resources available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2 px-4 font-medium text-muted-foreground">Name</th>
            <th className="text-left py-2 px-4 font-medium text-muted-foreground">Type</th>
            <th className="text-left py-2 px-4 font-medium text-muted-foreground">Region</th>
            <th className="text-right py-2 px-4 font-medium text-muted-foreground">Monthly Cost</th>
          </tr>
        </thead>
        <tbody>
          {resources.map((resource) => (
            <tr key={resource.id} className="border-b hover:bg-muted/50">
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: providerColor }} />
                  <span className="font-medium">{resource.name}</span>
                </div>
                <div className="text-xs text-muted-foreground">{resource.id}</div>
              </td>
              <td className="py-3 px-4">{resource.type}</td>
              <td className="py-3 px-4">{resource.region}</td>
              <td className="py-3 px-4 text-right font-medium">{formatCurrency(resource.cost)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
