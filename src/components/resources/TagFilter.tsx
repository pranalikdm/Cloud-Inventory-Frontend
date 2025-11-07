
// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { 
//   Card, 
//   CardContent, 
//   CardDescription, 
//   CardFooter, 
//   CardHeader, 
//   CardTitle 
// } from "@/components/ui/card";
// import { Search, Tag, X } from "lucide-react";
// import { Badge } from "@/components/ui/badge";

// interface TagFilterProps {
//   onSearch: (tags: Record<string, string>) => void;
// }

// export function TagFilter({ onSearch }: TagFilterProps) {
//   const [tags, setTags] = useState<Record<string, string>>({
//     Project: "24-CPR-8532",
//     Client: "hdfc",
//     Owner: "",
//   });

//   const handleChange = (key: string, value: string) => {
//     setTags({ ...tags, [key]: value });
//   };

//   const handleSearch = () => {
//     const filteredTags = Object.fromEntries(
//       Object.entries(tags).filter(([_, value]) => value.trim() !== "")
//     );
//     onSearch(filteredTags);
//   };

//   const clearFilters = () => {
//     setTags({
//       Project: "",
//       Client: "",
//       Owner: "",
//     });
//   };

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Resource Filter</CardTitle>
//         <CardDescription>Filter cloud resources by tags</CardDescription>
//       </CardHeader>
//       <CardContent className="space-y-4">
//         <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-3">
//           {Object.keys(tags).map((key) => (
//             <div key={key} className="grid gap-1">
//               <Label htmlFor={key}>{key}</Label>
//               <div className="relative">
//                 <Tag className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   id={key}
//                   placeholder={`Filter by ${key.toLowerCase()}`}
//                   className="pl-8"
//                   value={tags[key]}
//                   onChange={(e) => handleChange(key, e.target.value)}
//                 />
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="flex flex-wrap gap-2">
//           {Object.entries(tags).map(([key, value]) => (
//             value && (
//               <Badge key={key} variant="secondary" className="gap-1">
//                 <span className="font-medium">{key}:</span> {value}
//                 <X 
//                   className="h-3 w-3 cursor-pointer" 
//                   onClick={() => handleChange(key, "")}
//                 />
//               </Badge>
//             )
//           ))}
//         </div>
//       </CardContent>
//       <CardFooter className="flex justify-between">
//         <Button variant="ghost" onClick={clearFilters}>
//           Clear
//         </Button>
//         <Button onClick={handleSearch}>
//           <Search className="mr-2 h-4 w-4" />
//           Search Resources
//         </Button>
//       </CardFooter>
//     </Card>
//   );
// }

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Search, Tag, X, Server, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TagFilterProps {
  onSearch: (filters: Record<string, string>) => void;
}

export function TagFilter({ onSearch }: TagFilterProps) {
  const [filters, setFilters] = useState<Record<string, string>>({
    Type: "",
    Region: "",
  });

  const resourceTypes = [
    "EC2 Instance",
    "RDS Instance", 
    "S3 Bucket"
  ];

  const regions = [
    "us-east-1",
    "us-east-2", 
    "us-west-1",
    "us-west-2",
    "eu-west-1",
    "eu-west-2",
    "eu-central-1",
    "ap-south-1",
    "ap-southeast-1",
    "ap-southeast-2",
    "ap-northeast-1"
  ];

  const handleChange = (key: string, value: string) => {
    setFilters({ ...filters, [key]: value });
  };

  const handleSearch = () => {
    const filteredData = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value.trim() !== "")
    );
    onSearch(filteredData);
  };

  const clearFilters = () => {
    setFilters({
      Type: "",
      Region: "",
    });
  };

  const getIcon = (key: string) => {
    switch(key) {
      case 'Type':
        return <Server className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />;
      case 'Region':
        return <Globe className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />;
      default:
        return <Tag className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resource Filter</CardTitle>
        <CardDescription>Filter cloud resources by type and region</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
          <div className="grid gap-1">
            <Label htmlFor="Type">Resource Type</Label>
            <div className="relative">
              <Server className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <select
                id="Type"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-8 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                value={filters.Type}
                onChange={(e) => handleChange('Type', e.target.value)}
              >
                <option value="">All Types</option>
                {resourceTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-1">
            <Label htmlFor="Region">Region</Label>
            <div className="relative">
              <Globe className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <select
                id="Region"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-8 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                value={filters.Region}
                onChange={(e) => handleChange('Region', e.target.value)}
              >
                <option value="">All Regions</option>
                {regions.map((region) => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).map(([key, value]) => (
            value && (
              <Badge key={key} variant="secondary" className="gap-1">
                <span className="font-medium">{key}:</span> {value}
                <X 
                  className="h-3 w-3 cursor-pointer" 
                  onClick={() => handleChange(key, "")}
                />
              </Badge>
            )
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost" onClick={clearFilters}>
          Clear
        </Button>
        <Button onClick={handleSearch}>
          <Search className="mr-2 h-4 w-4" />
          Search Resources
        </Button>
      </CardFooter>
    </Card>
  );
}