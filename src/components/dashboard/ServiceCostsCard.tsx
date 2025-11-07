
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// // Sample data for each cloud provider
// const awsData = [
//   { name: 'EC2', cost: 2800 },
//   { name: 'S3', cost: 1200 },
//   { name: 'RDS', cost: 900 },
//   { name: 'Lambda', cost: 600 },
//   { name: 'Other', cost: 1000 },
// ];

// const gcpData = [
//   { name: 'Compute', cost: 1500 },
//   { name: 'Storage', cost: 900 },
//   { name: 'BigQuery', cost: 700 },
//   { name: 'Network', cost: 400 },
//   { name: 'Other', cost: 300 },
// ];

// const azureData = [
//   { name: 'VM', cost: 1200 },
//   { name: 'Storage', cost: 600 },
//   { name: 'SQL DB', cost: 500 },
//   { name: 'App Service', cost: 300 },
//   { name: 'Other', cost: 300 },
// ];

// export function ServiceCostsCard() {
//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   return (
//     <Card className="col-span-2">
//       <CardHeader>
//         <CardTitle>Service Costs</CardTitle>
//         <CardDescription>Breakdown by cloud service</CardDescription>
//       </CardHeader>
//       <CardContent>
//         <Tabs defaultValue="aws">
//           <TabsList className="mb-4">
//             <TabsTrigger value="aws">AWS</TabsTrigger>
//             <TabsTrigger value="gcp">GCP</TabsTrigger>
//             <TabsTrigger value="azure">Azure</TabsTrigger>
//           </TabsList>
          
//           <TabsContent value="aws">
//             <ServiceBarChart data={awsData} color="#FF9900" />
//           </TabsContent>
          
//           <TabsContent value="gcp">
//             <ServiceBarChart data={gcpData} color="green" />
//           </TabsContent>
          
//           <TabsContent value="azure">
//             <ServiceBarChart data={azureData} color="#0078D4" />
//           </TabsContent>
//         </Tabs>
//       </CardContent>
//     </Card>
//   );
// }

// interface ServiceBarChartProps {
//   data: { name: string; cost: number }[];
//   color: string;
// }

// function ServiceBarChart({ data, color }: ServiceBarChartProps) {
//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   return (
//     <div className="h-[250px]">
//       <ResponsiveContainer width="100%" height="100%">
//         <BarChart
//           data={data}
//           layout="vertical"
//           margin={{ top: 5, right: 30, left: 50, bottom: 5 }}
//         >
//           <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
//           <XAxis type="number" tickFormatter={(value) => formatCurrency(value)} />
//           <YAxis type="category" dataKey="name" />
//           <Tooltip formatter={(value) => formatCurrency(value as number)} />
//           <Bar dataKey="cost" fill={color} barSize={30} radius={[0, 4, 4, 0]} />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }



// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { useState } from "react";
// import { Button } from "@/components/ui/button";

// // Sample data for each cloud provider with more dummy accounts
// const awsData = [
//   { name: 'EC2', cost: 2800, account: '013520239305' },
//   { name: 'S3', cost: 1200, account: '557015328168' },
//   { name: 'RDS', cost: 900, account: '163389179205' },
//   { name: 'Lambda', cost: 600, account: '353211646521' },
//   { name: 'CloudFront', cost: 500, account: '481763372338' },
//   { name: 'ECS', cost: 750, account: '217564395028' },
//   { name: 'DynamoDB', cost: 450, account: '634192850743' },
//   { name: 'Other', cost: 1000, account: 'Others' },
// ];

// const gcpData = [
//   { name: 'Compute', cost: 1500, account: '013520239305' },
//   { name: 'Storage', cost: 900, account: '557015328168' },
//   { name: 'BigQuery', cost: 700, account: '163389179205' },
//   { name: 'Network', cost: 400, account: '353211646521' },
//   { name: 'Firebase', cost: 350, account: '481763372338' },
//   { name: 'PubSub', cost: 250, account: '876543210987' },
//   { name: 'Cloud Run', cost: 300, account: '123456789012' },
//   { name: 'Other', cost: 300, account: 'Others' },
// ];

// const azureData = [
//   { name: 'VM', cost: 1200, account: '013520239305' },
//   { name: 'Storage', cost: 600, account: '557015328168' },
//   { name: 'SQL DB', cost: 500, account: '163389179205' },
//   { name: 'App Service', cost: 300, account: '353211646521' },
//   { name: 'Functions', cost: 250, account: '481763372338' },
//   { name: 'Cosmos DB', cost: 450, account: '098765432109' },
//   { name: 'Event Hub', cost: 200, account: '543216789012' },
//   { name: 'Other', cost: 300, account: 'Others' },
// ];

// export function ServiceCostsCard() {
//   const [provider, setProvider] = useState("aws");
//   const [viewType, setViewType] = useState("service");
//   const [selectedAccount, setSelectedAccount] = useState(null);

//   const formatCurrency = (value) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   // Define current data based on selected provider
//   const getCurrentData = () => {
//     switch (provider) {
//       case "aws": return awsData;
//       case "gcp": return gcpData;
//       case "azure": return azureData;
//       default: return awsData;
//     }
//   };

//   const currentData = getCurrentData();

//   // Get color based on provider
//   const getProviderColor = () => {
//     switch (provider) {
//       case "aws": return "#FF9900";
//       case "gcp": return "#34A853";
//       case "azure": return "#0078D4";
//       default: return "#FF9900";
//     }
//   };

//   // Process data for account view - aggregate costs by account
//   const getAccountData = () => {
//     const accountTotals = {};
    
//     currentData.forEach(item => {
//       if (!accountTotals[item.account]) {
//         accountTotals[item.account] = 0;
//       }
//       accountTotals[item.account] += item.cost;
//     });
    
//     return Object.keys(accountTotals).map(account => ({
//       name: account,
//       cost: accountTotals[account]
//     }));
//   };

//   // Filter services by selected account
//   const getServicesByAccount = (accountId) => {
//     return currentData.filter(item => item.account === accountId);
//   };

//   // Get data based on view type and selected account
//   const getDisplayData = () => {
//     if (viewType === "account") {
//       return getAccountData();
//     }
//     if (selectedAccount) {
//       // When an account is selected, only show services for that account
//       return getServicesByAccount(selectedAccount);
//     }
//     return currentData;
//   };

//   // Handle bar click for account drill-down
//   const handleBarClick = (data) => {
//     if (viewType === "account" && data && data.name) {
//       setSelectedAccount(data.name);
//       setViewType("service");
//     }
//   };

//   // Reset account filter
//   const resetAccountFilter = () => {
//     setSelectedAccount(null);
//   };

//   // Helper function to get appropriate chart title
//   const getChartTitle = () => {
//     if (selectedAccount) {
//       return `${provider.toUpperCase()} Services for Account ${selectedAccount}`;
//     }
//     return `${provider.toUpperCase()} Costs by ${viewType === "service" ? "Service" : "Account"}`;
//   };

//   return (
//     <Card className="col-span-2">
//       <CardHeader>
//         <CardTitle>Cloud Service Costs</CardTitle>
//         <CardDescription>Breakdown by provider and service</CardDescription>
        
//         <div className="space-y-4 mt-4">
//           {/* Cloud Provider Selection */}
//           <div className="space-y-2">
//             <p className="text-sm font-medium">Cloud Provider:</p>
//             <Tabs value={provider} onValueChange={(val) => { setProvider(val); setSelectedAccount(null); }} className="w-full">
//               <TabsList>
//                 <TabsTrigger value="aws">AWS</TabsTrigger>
//                 <TabsTrigger value="gcp">GCP</TabsTrigger>
//                 <TabsTrigger value="azure">Azure</TabsTrigger>
//               </TabsList>
//             </Tabs>
//           </div>
          
//           {/* View Type Selection */}
//           <div className="space-y-2">
//             <p className="text-sm font-medium">View By:</p>
//             <Tabs value={viewType} onValueChange={(val) => { setViewType(val); if (val === "account") setSelectedAccount(null); }} className="w-full">
//               <TabsList>
//                 <TabsTrigger value="service">Service</TabsTrigger>
//                 <TabsTrigger value="account">Account</TabsTrigger>
//               </TabsList>
//             </Tabs>
//           </div>

//           {/* Account Filter Indicator */}
//           {selectedAccount && (
//             <div className="flex items-center justify-between bg-slate-100 p-2 rounded-md">
//               <p className="text-sm">Filtered by account: <span className="font-medium">{selectedAccount}</span></p>
//               <Button variant="outline" size="sm" onClick={resetAccountFilter}>
//                 Clear Filter
//               </Button>
//             </div>
//           )}
//         </div>
//       </CardHeader>
//       <CardContent>
//         <ServiceBarChart 
//           data={getDisplayData()} 
//           color={getProviderColor()} 
//           title={getChartTitle()}
//           onBarClick={handleBarClick}
//           viewType={viewType}
//         />
//       </CardContent>
//     </Card>
//   );
// }

// interface ServiceBarChartProps {
//   data: { name: string; cost: number; account?: string }[];
//   color: string;
//   title?: string;
//   onBarClick?: (data: any) => void;
//   viewType: string;
// }

// function ServiceBarChart({ data, color, title, onBarClick, viewType }: ServiceBarChartProps) {
//   const formatCurrency = (value) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//     }).format(value);
//   };
// //type filter to be included in this also.
//   return (
//     <div className="space-y-2">
//       {title && <h3 className="text-sm font-medium text-center">{title}</h3>}
//       <div className="h-300">
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart
//             data={data}
//             layout="horizontal"
//             margin={{ top: 5, right: 30, left: 20, bottom: 40 }}
//             onClick={(e) => {
//               // Only process clicks in account view
//               if (viewType === "account" && e && e.activePayload && e.activePayload[0]) {
//                 onBarClick && onBarClick(e.activePayload[0].payload);
//               }
//             }}
//           >
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
//             <YAxis tickFormatter={(value) => formatCurrency(value)} />
//             <Tooltip formatter={(value) => formatCurrency(value)} />
//             <Bar dataKey="cost" fill={color} barSize={30} radius={[4, 4, 0, 0]} cursor={viewType === "account" ? "pointer" : "default"} />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//       {viewType === "account" && (
//         <p className="text-xs text-center text-gray-500 mt-2">Click on an account bar to see service breakdown</p>
//       )}
//     </div>
//   );
// }

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, CalendarDays } from "lucide-react";

// Base data for each cloud provider
const baseAwsData = [
  { name: 'EC2', baseCost: 2800, account: '013520239305' },
  { name: 'S3', baseCost: 1200, account: '557015328168' },
  { name: 'RDS', baseCost: 900, account: '163389179205' },
  { name: 'Lambda', baseCost: 600, account: '353211646521' },
  { name: 'CloudFront', baseCost: 500, account: '481763372338' },
  { name: 'ECS', baseCost: 750, account: '217564395028' },
  { name: 'DynamoDB', baseCost: 450, account: '634192850743' },
  { name: 'Other', baseCost: 1000, account: 'Others' },
];

const baseGcpData = [
  { name: 'Compute', baseCost: 1500, account: '013520239305' },
  { name: 'Storage', baseCost: 900, account: '557015328168' },
  { name: 'BigQuery', baseCost: 700, account: '163389179205' },
  { name: 'Network', baseCost: 400, account: '353211646521' },
  { name: 'Firebase', baseCost: 350, account: '481763372338' },
  { name: 'PubSub', baseCost: 250, account: '876543210987' },
  { name: 'Cloud Run', baseCost: 300, account: '123456789012' },
  { name: 'Other', baseCost: 300, account: 'Others' },
];

const baseAzureData = [
  { name: 'VM', baseCost: 1200, account: '013520239305' },
  { name: 'Storage', baseCost: 600, account: '557015328168' },
  { name: 'SQL DB', baseCost: 500, account: '163389179205' },
  { name: 'App Service', baseCost: 300, account: '353211646521' },
  { name: 'Functions', baseCost: 250, account: '481763372338' },
  { name: 'Cosmos DB', baseCost: 450, account: '098765432109' },
  { name: 'Event Hub', baseCost: 200, account: '543216789012' },
  { name: 'Other', baseCost: 300, account: 'Others' },
];

// Time period multipliers to simulate realistic cost variations
const timeMultipliers = {
  today: 0.033, // 1/30th of monthly cost
  yesterday: 0.031,
  thisWeek: 0.23, // ~7/30 days
  thisMonth: 1.0, // base cost
  lastWeek: 0.233,
  lastMonth: 0.97, // slightly lower
  last3Months: 2.89, // ~3 months with some variation
  last6Months: 5.67, // ~6 months with growth
};

export function ServiceCostsCard() {
  const [provider, setProvider] = useState("aws");
  const [viewType, setViewType] = useState("service");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [timeFilter, setTimeFilter] = useState("thisMonth");
  const [showCustomRange, setShowCustomRange] = useState(false);
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  // Calculate costs based on time filter
  const applyCostMultiplier = (baseCost, timeFilter, customDays = null) => {
    if (timeFilter === 'custom' && customDays) {
      // For custom range, calculate based on daily average
      const dailyRate = baseCost / 30; // Assume monthly base cost
      return Math.round(dailyRate * customDays * (0.9 + Math.random() * 0.2)); // Add some randomness
    }
    
    const multiplier = timeMultipliers[timeFilter] || 1;
    return Math.round(baseCost * multiplier * (0.9 + Math.random() * 0.2)); // Add 10% randomness
  };

  // Get custom date range in days
  const getCustomRangeDays = () => {
    if (!customStartDate || !customEndDate) return null;
    const start = new Date(customStartDate);
    const end = new Date(customEndDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Define current data based on selected provider with time-adjusted costs
  const getCurrentData = () => {
    let baseData;
    switch (provider) {
      case "aws": baseData = baseAwsData; break;
      case "gcp": baseData = baseGcpData; break;
      case "azure": baseData = baseAzureData; break;
      default: baseData = baseAwsData;
    }
    
    const customDays = timeFilter === 'custom' ? getCustomRangeDays() : null;
    
    return baseData.map(item => ({
      name: item.name,
      cost: applyCostMultiplier(item.baseCost, timeFilter, customDays),
      account: item.account
    }));
  };

  const currentData = getCurrentData();

  // Get color based on provider
  const getProviderColor = () => {
    switch (provider) {
      case "aws": return "#FF9900";
      case "gcp": return "#34A853";
      case "azure": return "#0078D4";
      default: return "#FF9900";
    }
  };

  // Process data for account view - aggregate costs by account
  const getAccountData = () => {
    const accountTotals = {};
    
    currentData.forEach(item => {
      if (!accountTotals[item.account]) {
        accountTotals[item.account] = 0;
      }
      accountTotals[item.account] += item.cost;
    });
    
    return Object.keys(accountTotals).map(account => ({
      name: account,
      cost: accountTotals[account]
    }));
  };

  // Filter services by selected account
  const getServicesByAccount = (accountId) => {
    return currentData.filter(item => item.account === accountId);
  };

  // Get data based on view type and selected account
  const getDisplayData = () => {
    if (viewType === "account") {
      return getAccountData();
    }
    if (selectedAccount) {
      return getServicesByAccount(selectedAccount);
    }
    return currentData;
  };

  // Handle bar click for account drill-down
  const handleBarClick = (data) => {
    if (viewType === "account" && data && data.name) {
      setSelectedAccount(data.name);
      setViewType("service");
    }
  };

  // Reset account filter
  const resetAccountFilter = () => {
    setSelectedAccount(null);
  };

  // Handle time filter change
  const handleTimeFilterChange = (newFilter) => {
    setTimeFilter(newFilter);
    if (newFilter === 'custom') {
      setShowCustomRange(true);
      // Set default dates (last 30 days)
      const today = new Date();
      const thirtyDaysAgo = new Date(today);
      thirtyDaysAgo.setDate(today.getDate() - 30);
      
      setCustomEndDate(today.toISOString().split('T')[0]);
      setCustomStartDate(thirtyDaysAgo.toISOString().split('T')[0]);
    } else {
      setShowCustomRange(false);
    }
  };

  // Validate custom date range
  const isCustomRangeValid = () => {
    if (!customStartDate || !customEndDate) return false;
    const start = new Date(customStartDate);
    const end = new Date(customEndDate);
    const today = new Date();
    const sixMonthsAgo = new Date(today);
    sixMonthsAgo.setMonth(today.getMonth() - 6);
    
    return start >= sixMonthsAgo && end <= today && start <= end;
  };

  // Get time filter display name
  const getTimeFilterDisplayName = () => {
    const names = {
      today: "Today",
      yesterday: "Yesterday", 
      thisWeek: "This Week",
      thisMonth: "This Month",
      lastWeek: "Last Week",
      lastMonth: "Last Month",
      last3Months: "Last 3 Months",
      last6Months: "Last 6 Months",
      custom: "Custom Range"
    };
    return names[timeFilter] || "This Month";
  };

  // Helper function to get appropriate chart title
  const getChartTitle = () => {
    const timeDisplay = getTimeFilterDisplayName();
    if (selectedAccount) {
      return `${provider.toUpperCase()} Services for Account ${selectedAccount} (${timeDisplay})`;
    }
    return `${provider.toUpperCase()} Costs by ${viewType === "service" ? "Service" : "Account"} (${timeDisplay})`;
  };

  // Get max date for date inputs (today)
  const getMaxDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  // Get min date for date inputs (6 months ago)
  const getMinDate = () => {
    const today = new Date();
    const sixMonthsAgo = new Date(today);
    sixMonthsAgo.setMonth(today.getMonth() - 6);
    return sixMonthsAgo.toISOString().split('T')[0];
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Cloud Service Costs</CardTitle>
        <CardDescription>Breakdown by provider, service, and time period</CardDescription>
        
        <div className="space-y-4 mt-4">
          {/* Time Period Selection */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <p className="text-sm font-medium">Time Period:</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={timeFilter === "today" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("today")}
              >
                Today
              </Button>
              <Button
                variant={timeFilter === "yesterday" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("yesterday")}
              >
                Yesterday
              </Button>
              <Button
                variant={timeFilter === "thisWeek" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("thisWeek")}
              >
                This Week
              </Button>
              <Button
                variant={timeFilter === "thisMonth" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("thisMonth")}
              >
                This Month
              </Button>
              <Button
                variant={timeFilter === "lastWeek" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("lastWeek")}
              >
                Last Week
              </Button>
              <Button
                variant={timeFilter === "lastMonth" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("lastMonth")}
              >
                Last Month
              </Button>
              <Button
                variant={timeFilter === "last3Months" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("last3Months")}
              >
                Last 3 Months
              </Button>
              <Button
                variant={timeFilter === "last6Months" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("last6Months")}
              >
                Last 6 Months
              </Button>
              <Button
                variant={timeFilter === "custom" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTimeFilterChange("custom")}
              >
                <Calendar className="h-3 w-3 mr-1" />
                Custom
              </Button>
            </div>
          </div>

          {/* Custom Date Range */}
          {showCustomRange && (
            <div className="space-y-3 p-4 bg-slate-50 rounded-lg border">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <p className="text-sm font-medium">Custom Date Range:</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-600 block mb-1">Start Date:</label>
                  <input
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    min={getMinDate()}
                    max={customEndDate || getMaxDate()}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">End Date:</label>
                  <input
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    min={customStartDate || getMinDate()}
                    max={getMaxDate()}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                </div>
              </div>
              {!isCustomRangeValid() && (customStartDate || customEndDate) && (
                <p className="text-xs text-red-600">
                  Please select a valid date range within the last 6 months
                </p>
              )}
              {isCustomRangeValid() && (
                <p className="text-xs text-green-600">
                  Date range: {getCustomRangeDays()} days selected
                </p>
              )}
            </div>
          )}
          
          {/* Cloud Provider Selection */}
          <div className="space-y-2">
            <p className="text-sm font-medium">Cloud Provider:</p>
            <Tabs value={provider} onValueChange={(val) => { setProvider(val); setSelectedAccount(null); }} className="w-full">
              <TabsList>
                <TabsTrigger value="aws">AWS</TabsTrigger>
                <TabsTrigger value="gcp">GCP</TabsTrigger>
                <TabsTrigger value="azure">Azure</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          
          {/* View Type Selection */}
          <div className="space-y-2">
            <p className="text-sm font-medium">View By:</p>
            <Tabs value={viewType} onValueChange={(val) => { setViewType(val); if (val === "account") setSelectedAccount(null); }} className="w-full">
              <TabsList>
                <TabsTrigger value="service">Service</TabsTrigger>
                <TabsTrigger value="account">Account</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Account Filter Indicator */}
          {selectedAccount && (
            <div className="flex items-center justify-between bg-slate-100 p-2 rounded-md">
              <p className="text-sm">Filtered by account: <span className="font-medium">{selectedAccount}</span></p>
              <Button variant="outline" size="sm" onClick={resetAccountFilter}>
                Clear Filter
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ServiceBarChart 
          data={getDisplayData()} 
          color={getProviderColor()} 
          title={getChartTitle()}
          onBarClick={handleBarClick}
          viewType={viewType}
        />
      </CardContent>
    </Card>
  );
}

interface ServiceBarChartProps {
  data: { name: string; cost: number; account?: string }[];
  color: string;
  title?: string;
  onBarClick?: (data: any) => void;
  viewType: string;
}

function ServiceBarChart({ data, color, title, onBarClick, viewType }: ServiceBarChartProps) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-2">
      {title && <h3 className="text-sm font-medium text-center">{title}</h3>}
      <div className="h-300">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            layout="horizontal"
            margin={{ top: 5, right: 30, left: 20, bottom: 40 }}
            onClick={(e) => {
              if (viewType === "account" && e && e.activePayload && e.activePayload[0]) {
                onBarClick && onBarClick(e.activePayload[0].payload);
              }
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
            <YAxis tickFormatter={(value) => formatCurrency(value)} />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Bar dataKey="cost" fill={color} barSize={30} radius={[4, 4, 0, 0]} cursor={viewType === "account" ? "pointer" : "default"} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      {viewType === "account" && (
        <p className="text-xs text-center text-gray-500 mt-2">Click on an account bar to see service breakdown</p>
      )}
    </div>
  );
}

// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { useState } from "react";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// // Sample data for each cloud provider with more dummy accounts
// const awsData = [
//   { name: 'EC2', cost: 2800, account: '013520239305' },
//   { name: 'S3', cost: 1200, account: '557015328168' },
//   { name: 'RDS', cost: 900, account: '163389179205' },
//   { name: 'Lambda', cost: 600, account: '353211646521' },
//   { name: 'CloudFront', cost: 500, account: '481763372338' },
//   { name: 'ECS', cost: 750, account: '217564395028' },
//   { name: 'DynamoDB', cost: 450, account: '634192850743' },
//   { name: 'Other', cost: 1000, account: 'Others' },
// ];

// const gcpData = [
//   { name: 'Compute', cost: 1500, account: '013520239305' },
//   { name: 'Storage', cost: 900, account: '557015328168' },
//   { name: 'BigQuery', cost: 700, account: '163389179205' },
//   { name: 'Network', cost: 400, account: '353211646521' },
//   { name: 'Firebase', cost: 350, account: '481763372338' },
//   { name: 'PubSub', cost: 250, account: '876543210987' },
//   { name: 'Cloud Run', cost: 300, account: '123456789012' },
//   { name: 'Other', cost: 300, account: 'Others' },
// ];

// const azureData = [
//   { name: 'VM', cost: 1200, account: '013520239305' },
//   { name: 'Storage', cost: 600, account: '557015328168' },
//   { name: 'SQL DB', cost: 500, account: '163389179205' },
//   { name: 'App Service', cost: 300, account: '353211646521' },
//   { name: 'Functions', cost: 250, account: '481763372338' },
//   { name: 'Cosmos DB', cost: 450, account: '098765432109' },
//   { name: 'Event Hub', cost: 200, account: '543216789012' },
//   { name: 'Other', cost: 300, account: 'Others' },
// ];

// export function ServiceCostsCard() {
//   const [provider, setProvider] = useState("aws");
//   const [viewType, setViewType] = useState("service");

//   const formatCurrency = (value) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   // Define current data based on selected provider
//   const getCurrentData = () => {
//     switch (provider) {
//       case "aws": return awsData;
//       case "gcp": return gcpData;
//       case "azure": return azureData;
//       default: return awsData;
//     }
//   };

//   const currentData = getCurrentData();

//   // Get color based on provider
//   const getProviderColor = () => {
//     switch (provider) {
//       case "aws": return "#FF9900";
//       case "gcp": return "#34A853";
//       case "azure": return "#0078D4";
//       default: return "#FF9900";
//     }
//   };

//   // Process data for account view - aggregate costs by account
//   const getAccountData = () => {
//     const accountTotals = {};
    
//     currentData.forEach(item => {
//       if (!accountTotals[item.account]) {
//         accountTotals[item.account] = 0;
//       }
//       accountTotals[item.account] += item.cost;
//     });
    
//     return Object.keys(accountTotals).map(account => ({
//       name: account,
//       cost: accountTotals[account]
//     }));
//   };

//   // Get data based on view type
//   const getDisplayData = () => {
//     if (viewType === "account") {
//       return getAccountData();
//     }
//     return currentData;
//   };

//   return (
//     <Card className="col-span-2">
//       <CardHeader>
//         <CardTitle>Cloud Service Costs</CardTitle>
//         <CardDescription>Breakdown by provider and service</CardDescription>
        
//         <div className="space-y-4 mt-4">
//           {/* Cloud Provider Selection */}
//           <div className="space-y-2">
//             <p className="text-sm font-medium">Cloud Provider:</p>
//             <Tabs value={provider} onValueChange={setProvider} className="w-full">
//               <TabsList>
//                 <TabsTrigger value="aws">AWS</TabsTrigger>
//                 <TabsTrigger value="gcp">GCP</TabsTrigger>
//                 <TabsTrigger value="azure">Azure</TabsTrigger>
//               </TabsList>
//             </Tabs>
//           </div>
          
//           {/* View Type Selection */}
//           <div className="space-y-2">
//             <p className="text-sm font-medium">View By:</p>
//             <Tabs value={viewType} onValueChange={setViewType} className="w-full">
//               <TabsList>
//                 <TabsTrigger value="service">Service</TabsTrigger>
//                 <TabsTrigger value="account">Account</TabsTrigger>
//               </TabsList>
//             </Tabs>
//           </div>
//         </div>
//       </CardHeader>
//       <CardContent>
//         <ServiceBarChart 
//           data={getDisplayData()} 
//           color={getProviderColor()} 
//           title={`${provider.toUpperCase()} Costs by ${viewType === "service" ? "Service" : "Account"}`}
//         />
//       </CardContent>
//     </Card>
//   );
// }

// interface ServiceBarChartProps {
//   data: { name: string; cost: number; account: string }[];
//   color: string;
//   title?: string;
// }

// function ServiceBarChart({ data, color, title }: ServiceBarChartProps) {
//   const formatCurrency = (value) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   return (
//     <div className="space-y-2">
//       {title && <h3 className="text-sm font-medium text-center">{title}</h3>}
//       <div className="h-[300px]">
//         <ResponsiveContainer width="100%" height="100%">
//           <BarChart
//             data={data}
//             layout="horizontal"
//             margin={{ top: 5, right: 30, left: 20, bottom: 40 }}
//           >
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
//             <YAxis tickFormatter={(value) => formatCurrency(value)} />
//             <Tooltip formatter={(value) => formatCurrency(value)} />
//             <Bar dataKey="cost" fill={color} barSize={30} radius={[4, 4, 0, 0]} />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }