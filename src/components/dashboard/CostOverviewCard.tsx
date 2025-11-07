
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   TooltipProps
// } from "recharts";
// import { Button } from "@/components/ui/button";
// import { RefreshCw, Calendar } from "lucide-react";
// import { useState } from "react";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// // Sample data for different time views
// const dailyData = [
//   { name: '1', AWS: 150, GCP: 80, Azure: 60, total: 290 },
//   { name: '2', AWS: 160, GCP: 85, Azure: 65, total: 310 },
//   { name: '3', AWS: 145, GCP: 90, Azure: 70, total: 305 },
//   { name: '4', AWS: 170, GCP: 95, Azure: 75, total: 340 },
//   { name: '5', AWS: 180, GCP: 100, Azure: 80, total: 360 },
//   { name: '6', AWS: 190, GCP: 110, Azure: 85, total: 385 },
//   { name: '7', AWS: 200, GCP: 115, Azure: 90, total: 405 },
//   { name: '8', AWS: 210, GCP: 120, Azure: 95, total: 425 },
//   { name: '9', AWS: 220, GCP: 125, Azure: 100, total: 445 },
//   { name: '10', AWS: 230, GCP: 130, Azure: 105, total: 465 },
//   { name: '11', AWS: 240, GCP: 135, Azure: 110, total: 485 },
//   { name: '12', AWS: 250, GCP: 140, Azure: 115, total: 505 },
//   { name: '13', AWS: 260, GCP: 145, Azure: 120, total: 525 },
//   { name: '14', AWS: 270, GCP: 150, Azure: 125, total: 545 },
// ];

// const monthlyData = [
//   { name: 'Jan', AWS: 4000, GCP: 2400, Azure: 1800, total: 8200 },
//   { name: 'Feb', AWS: 4200, GCP: 2800, Azure: 2000, total: 9000 },
//   { name: 'Mar', AWS: 4500, GCP: 3000, Azure: 2200, total: 9700 },
//   { name: 'Apr', AWS: 4100, GCP: 2900, Azure: 2100, total: 9100 },
//   { name: 'May', AWS: 4700, GCP: 3200, Azure: 2400, total: 10300 },
//   { name: 'Jun', AWS: 5000, GCP: 3400, Azure: 2600, total: 11000 },
//   { name: 'Jul', AWS: 5200, GCP: 3600, Azure: 2800, total: 11600 },
//   { name: 'Aug', AWS: 5400, GCP: 3800, Azure: 3000, total: 12200 },
//   { name: 'Sep', AWS: 5600, GCP: 4000, Azure: 3200, total: 12800 },
//   { name: 'Oct', AWS: 5800, GCP: 4200, Azure: 3400, total: 13400 },
//   { name: 'Nov', AWS: 6000, GCP: 4400, Azure: 3600, total: 14000 },
//   { name: 'Dec', AWS: 6200, GCP: 4600, Azure: 3800, total: 14600 },
// ];

// const yearlyData = [
//   { name: '2020', AWS: 42000, GCP: 28000, Azure: 18000, total: 88000 },
//   { name: '2021', AWS: 46000, GCP: 32000, Azure: 22000, total: 100000 },
//   { name: '2022', AWS: 52000, GCP: 36000, Azure: 26000, total: 114000 },
//   { name: '2023', AWS: 58000, GCP: 40000, Azure: 30000, total: 128000 },
//   { name: '2024', AWS: 64000, GCP: 44000, Azure: 34000, total: 142000 },
// ];

// const formatCurrency = (value: number) => {
//   return new Intl.NumberFormat('en-US', {
//     style: 'currency',
//     currency: 'USD',
//     minimumFractionDigits: 0,
//   }).format(value);
// };

// const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
//   if (active && payload && payload.length) {
//     return (
//       <div className="bg-white p-3 border rounded-md shadow-md">
//         <p className="font-medium">{`${label}`}</p>
//         {payload.map((entry) => (
//           <p key={entry.name} style={{ color: entry.color }}>
//             {`${entry.name}: ${formatCurrency(entry.value as number)}`}
//           </p>
//         ))}
//       </div>
//     );
//   }
//   return null;
// };

// type TimeView = 'daily' | 'monthly' | 'yearly';

// export function CostOverviewCard() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [timeView, setTimeView] = useState<TimeView>('monthly');

//   const refreshData = () => {
//     setIsLoading(true);
//     // Simulate API call
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 1500);
//   };

//   const getDataByTimeView = () => {
//     switch (timeView) {
//       case 'daily':
//         return dailyData;
//       case 'monthly':
//         return monthlyData;
//       case 'yearly':
//         return yearlyData;
//       default:
//         return monthlyData;
//     }
//   };

//   const getYAxisTickFormatter = () => {
//     switch (timeView) {
//       case 'daily':
//         return (value: number) => `$${value}`;
//       case 'monthly':
//         return (value: number) => `$${value / 1000}k`;
//       case 'yearly':
//         return (value: number) => `$${value / 1000}k`;
//       default:
//         return (value: number) => `$${value / 1000}k`;
//     }
//   };

//   const handleTimeViewChange = (value: string) => {
//     setTimeView(value as TimeView);
//   };

//   return (
//     <Card className="col-span-3">
//       <CardHeader className="flex flex-row items-center justify-between">
//         <div>
//           <CardTitle>Cost Overview</CardTitle>
//           <CardDescription>
//             {timeView === 'daily' && 'Daily spending across cloud providers'}
//             {timeView === 'monthly' && 'Monthly spending across cloud providers'}
//             {timeView === 'yearly' && 'Yearly spending across cloud providers'}
//           </CardDescription>
//         </div>
//         <div className="flex items-center gap-2">
//           <Tabs value={timeView} onValueChange={handleTimeViewChange} className="mr-2">
//             <TabsList>
//               <TabsTrigger value="daily">Daily</TabsTrigger>
//               <TabsTrigger value="monthly">Monthly</TabsTrigger>
//               <TabsTrigger value="yearly">Yearly</TabsTrigger>
//             </TabsList>
//           </Tabs>
//           <Button 
//             variant="outline" 
//             size="sm" 
//             onClick={refreshData} 
//             disabled={isLoading}
//           >
//             <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
//             Refresh
//           </Button>
//         </div>
//       </CardHeader>
//       <CardContent>
//         <div className="h-[300px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <LineChart
//               data={getDataByTimeView()}
//               margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//               <XAxis dataKey="name" />
//               <YAxis
//                 tickFormatter={getYAxisTickFormatter()}
//               />
//               <Tooltip content={<CustomTooltip />} />
//               <Line
//                 type="monotone"
//                 dataKey="AWS"
//                 stroke="#FF9900"
//                 strokeWidth={2}
//                 dot={{ r: 3 }}
//                 activeDot={{ r: 6 }}
//               />
//               <Line
//                 type="monotone"
//                 dataKey="GCP"
//                 stroke="green"
//                 strokeWidth={2}
//                 dot={{ r: 3 }}
//                 activeDot={{ r: 6 }}
//               />
//               <Line
//                 type="monotone"
//                 dataKey="Azure"
//                 stroke="blue"
//                 strokeWidth={2}
//                 dot={{ r: 3 }}
//                 activeDot={{ r: 6 }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  TooltipProps
} from "recharts";
import { Button } from "@/components/ui/button";
import { RefreshCw, Calendar, X, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format, subDays, subWeeks, subMonths, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfDay, endOfDay } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Sample data generators for different periods
const generateDailyData = (days: number, startDate: Date) => {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const baseAWS = 150 + Math.floor(Math.random() * 100);
    const baseGCP = 80 + Math.floor(Math.random() * 60);
    const baseAzure = 60 + Math.floor(Math.random() * 50);
    return {
      name: format(date, 'M/d'),
      fullDate: format(date, 'MMM dd, yyyy'),
      AWS: baseAWS,
      GCP: baseGCP,
      Azure: baseAzure,
      total: baseAWS + baseGCP + baseAzure
    };
  });
};

const generateWeeklyData = (weeks: number, startDate: Date) => {
  return Array.from({ length: weeks }, (_, i) => {
    const weekStart = new Date(startDate);
    weekStart.setDate(weekStart.getDate() + (i * 7));
    const baseAWS = 1000 + Math.floor(Math.random() * 500);
    const baseGCP = 600 + Math.floor(Math.random() * 300);
    const baseAzure = 400 + Math.floor(Math.random() * 200);
    return {
      name: `Week ${i + 1}`,
      fullDate: `${format(startOfWeek(weekStart), 'MMM dd')} - ${format(endOfWeek(weekStart), 'MMM dd, yyyy')}`,
      AWS: baseAWS,
      GCP: baseGCP,
      Azure: baseAzure,
      total: baseAWS + baseGCP + baseAzure
    };
  });
};

const generateMonthlyData = (months: number, startDate: Date) => {
  return Array.from({ length: months }, (_, i) => {
    const monthDate = new Date(startDate);
    monthDate.setMonth(monthDate.getMonth() + i);
    const baseAWS = 4000 + Math.floor(Math.random() * 2000);
    const baseGCP = 2500 + Math.floor(Math.random() * 1500);
    const baseAzure = 1800 + Math.floor(Math.random() * 1000);
    return {
      name: format(monthDate, 'MMM yyyy'),
      fullDate: format(monthDate, 'MMMM yyyy'),
      AWS: baseAWS,
      GCP: baseGCP,
      Azure: baseAzure,
      total: baseAWS + baseGCP + baseAzure
    };
  });
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(value);
};

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    const data = payload[0]?.payload;
    return (
      <div className="bg-white p-3 border rounded-md shadow-md">
        <p className="font-medium">{data?.fullDate || label}</p>
        {payload.map((entry) => (
          <p key={entry.name} style={{ color: entry.color }}>
            {`${entry.name}: ${formatCurrency(entry.value as number)}`}
          </p>
        ))}
        <div className="border-t mt-2 pt-2">
          <p className="font-medium">
            Total: {formatCurrency(payload.reduce((sum, entry) => sum + (entry.value as number), 0))}
          </p>
        </div>
      </div>
    );
  }
  return null;
};

type TimeView = 'today' | 'yesterday' | 'thisWeek' | 'thisMonth' | 'lastWeek' | 'lastMonth' | 'last3Months' | 'last6Months' | 'custom';

const periodOptions = [
  { value: 'today', label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: 'thisWeek', label: 'This Week' },
  { value: 'thisMonth', label: 'This Month' },
  { value: 'lastWeek', label: 'Last Week' },
  { value: 'lastMonth', label: 'Last Month' },
  { value: 'last3Months', label: 'Last 3 Months' },
  { value: 'last6Months', label: 'Last 6 Months' },
  { value: 'custom', label: 'Custom Range' },
];

export function CostOverviewCard() {
  const [isLoading, setIsLoading] = useState(false);
  const [timeView, setTimeView] = useState<TimeView>('thisMonth');
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date | undefined }>({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  });
  const [chartData, setChartData] = useState([]);

  // Get the earliest selectable date (6 months ago)
  const sixMonthsAgo = subMonths(startOfDay(new Date()), 6);
  const today = endOfDay(new Date());

  useEffect(() => {
    generateChartData();
  }, [timeView, dateRange]);

  const generateChartData = () => {
    const now = new Date();
    let data = [];
    
    switch (timeView) {
      case 'today':
        data = generateDailyData(1, startOfDay(now));
        break;
        
      case 'yesterday':
        data = generateDailyData(1, startOfDay(subDays(now, 1)));
        break;
        
      case 'thisWeek':
        const thisWeekStart = startOfWeek(now);
        const daysInThisWeek = Math.ceil((now.getTime() - thisWeekStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        data = generateDailyData(daysInThisWeek, thisWeekStart);
        break;
        
      case 'thisMonth':
        const thisMonthStart = startOfMonth(now);
        const daysInThisMonth = Math.ceil((now.getTime() - thisMonthStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        data = generateDailyData(daysInThisMonth, thisMonthStart);
        break;
        
      case 'lastWeek':
        const lastWeekStart = startOfWeek(subWeeks(now, 1));
        data = generateDailyData(7, lastWeekStart);
        break;
        
      case 'lastMonth':
        const lastMonthStart = startOfMonth(subMonths(now, 1));
        const lastMonthEnd = endOfMonth(subMonths(now, 1));
        const daysInLastMonth = Math.ceil((lastMonthEnd.getTime() - lastMonthStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        data = generateDailyData(daysInLastMonth, lastMonthStart);
        break;
        
      case 'last3Months':
        data = generateMonthlyData(3, subMonths(now, 2));
        break;
        
      case 'last6Months':
        data = generateMonthlyData(6, subMonths(now, 5));
        break;
        
      case 'custom':
        if (dateRange.from && dateRange.to) {
          const diffTime = Math.abs(dateRange.to.getTime() - dateRange.from.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
          
          if (diffDays <= 31) {
            // Show daily data for ranges up to 31 days
            data = generateDailyData(diffDays, dateRange.from);
          } else if (diffDays <= 90) {
            // Show weekly data for ranges up to 90 days
            const diffWeeks = Math.ceil(diffDays / 7);
            data = generateWeeklyData(diffWeeks, dateRange.from);
          } else {
            // Show monthly data for longer ranges
            const diffMonths = Math.ceil(diffDays / 30);
            data = generateMonthlyData(diffMonths, dateRange.from);
          }
        }
        break;
        
      default:
        data = generateDailyData(30, subDays(now, 29));
    }
    
    setChartData(data);
  };
  
  const refreshData = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      generateChartData();
      setIsLoading(false);
    }, 1500);
  };

  const getYAxisTickFormatter = () => {
    const maxValue = Math.max(...chartData.map(item => item.total || 0));
    
    if (maxValue > 1000000) {
      return (value: number) => `$${(value / 1000000).toFixed(1)}M`;
    } else if (maxValue > 1000) {
      return (value: number) => `$${(value / 1000).toFixed(1)}K`;
    }
    return (value: number) => `$${value}`;
  };

  const getCardDescription = () => {
    const now = new Date();
    
    switch (timeView) {
      case 'today':
        return `Today's spending - ${format(now, 'MMMM dd, yyyy')}`;
      case 'yesterday':
        return `Yesterday's spending - ${format(subDays(now, 1), 'MMMM dd, yyyy')}`;
      case 'thisWeek':
        return `This week's spending - ${format(startOfWeek(now), 'MMM dd')} to ${format(now, 'MMM dd, yyyy')}`;
      case 'thisMonth':
        return `This month's spending - ${format(now, 'MMMM yyyy')}`;
      case 'lastWeek':
        const lastWeekStart = startOfWeek(subWeeks(now, 1));
        const lastWeekEnd = endOfWeek(subWeeks(now, 1));
        return `Last week's spending - ${format(lastWeekStart, 'MMM dd')} to ${format(lastWeekEnd, 'MMM dd, yyyy')}`;
      case 'lastMonth':
        const lastMonth = subMonths(now, 1);
        return `Last month's spending - ${format(lastMonth, 'MMMM yyyy')}`;
      case 'last3Months':
        return `Last 3 months spending - ${format(subMonths(now, 2), 'MMM yyyy')} to ${format(now, 'MMM yyyy')}`;
      case 'last6Months':
        return `Last 6 months spending - ${format(subMonths(now, 5), 'MMM yyyy')} to ${format(now, 'MMM yyyy')}`;
      case 'custom':
        if (dateRange.from && dateRange.to) {
          return `Custom range - ${format(dateRange.from, 'MMM dd, yyyy')} to ${format(dateRange.to, 'MMM dd, yyyy')}`;
        }
        return 'Custom date range';
      default:
        return 'Spending across cloud providers';
    }
  };

  const handlePeriodChange = (value: TimeView) => {
    setTimeView(value);
    
    // Auto-set date range for predefined periods
    const now = new Date();
    switch (value) {
      case 'today':
        setDateRange({ from: startOfDay(now), to: endOfDay(now) });
        break;
      case 'yesterday':
        const yesterday = subDays(now, 1);
        setDateRange({ from: startOfDay(yesterday), to: endOfDay(yesterday) });
        break;
      case 'thisWeek':
        setDateRange({ from: startOfWeek(now), to: endOfWeek(now) });
        break;
      case 'thisMonth':
        setDateRange({ from: startOfMonth(now), to: endOfMonth(now) });
        break;
      case 'lastWeek':
        const lastWeek = subWeeks(now, 1);
        setDateRange({ from: startOfWeek(lastWeek), to: endOfWeek(lastWeek) });
        break;
      case 'lastMonth':
        const lastMonth = subMonths(now, 1);
        setDateRange({ from: startOfMonth(lastMonth), to: endOfMonth(lastMonth) });
        break;
      case 'last3Months':
        setDateRange({ from: subMonths(now, 3), to: now });
        break;
      case 'last6Months':
        setDateRange({ from: subMonths(now, 6), to: now });
        break;
      case 'custom':
        // Keep existing range or set default
        if (!dateRange.from || !dateRange.to) {
          setDateRange({ from: subDays(now, 7), to: now });
        }
        break;
    }
  };

  const handleCustomDateChange = (range: { from: Date; to: Date | undefined } | undefined) => {
    if (range?.from) {
      // Ensure the selected date is not earlier than 6 months ago
      const constrainedFrom = range.from < sixMonthsAgo ? sixMonthsAgo : range.from;
      const constrainedTo = range.to && range.to > today ? today : range.to;
      
      setDateRange({
        from: constrainedFrom,
        to: constrainedTo || constrainedFrom
      });
    }
  };

  const getTotalSpending = () => {
    return chartData.reduce((sum, item) => sum + (item.total || 0), 0);
  };

  return (
    <Card className="col-span-3">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            Cost Overview
            <span className="text-sm font-normal text-muted-foreground">
              ({formatCurrency(getTotalSpending())} total)
            </span>
          </CardTitle>
          <CardDescription>
            {getCardDescription()}
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeView} onValueChange={handlePeriodChange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              {periodOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {timeView === 'custom' && (
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="ml-2 flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  {dateRange.from && format(dateRange.from, 'MMM dd')} - 
                  {dateRange.to ? format(dateRange.to, 'MMM dd') : 'Present'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <div className="p-3 border-b">
                  <p className="text-sm text-muted-foreground">
                    Select dates within the last 6 months
                  </p>
                </div>
                <CalendarComponent
                  mode="range"
                  defaultMonth={dateRange.from}
                  selected={dateRange}
                  onSelect={handleCustomDateChange}
                  numberOfMonths={2}
                  className="p-3"
                  disabled={(date) => 
                    date < sixMonthsAgo || date > today
                  }
                  fromDate={sixMonthsAgo}
                  toDate={today}
                />
                <div className="flex items-center justify-between p-3 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDateRange({
                      from: subDays(new Date(), 7),
                      to: new Date(),
                    })}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Reset to Last 7 Days
                  </Button>
                  <Button size="sm">
                    <Check className="h-4 w-4 mr-1" />
                    Apply Range
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
          
          <Button 
            variant="outline" 
            size="sm" 
            onClick={refreshData} 
            disabled={isLoading}
            className="ml-2"
          >
            <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                fontSize={12}
                angle={chartData.length > 15 ? -45 : 0}
                textAnchor={chartData.length > 15 ? "end" : "middle"}
                height={chartData.length > 15 ? 60 : 40}
              />
              <YAxis
                tickFormatter={getYAxisTickFormatter()}
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="AWS"
                stroke="#FF9900"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#FF9900" }}
                activeDot={{ r: 6, fill: "#FF9900" }}
              />
              <Line
                type="monotone"
                dataKey="GCP"
                stroke="green"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "green" }}
                activeDot={{ r: 6, fill: "green" }}
              />
              <Line
                type="monotone"
                dataKey="Azure"
                stroke="#0078D4"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#0078D4" }}
                activeDot={{ r: 6, fill: "#0078D4" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-sm text-muted-foreground">AWS</div>
            <div className="text-lg font-semibold text-[#FF9900]">
              {formatCurrency(chartData.reduce((sum, item) => sum + (item.AWS || 0), 0))}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Google Cloud</div>
            <div className="text-lg font-semibold text-[green]">
              {formatCurrency(chartData.reduce((sum, item) => sum + (item.GCP || 0), 0))}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Azure</div>
            <div className="text-lg font-semibold text-[#0078D4]">
              {formatCurrency(chartData.reduce((sum, item) => sum + (item.Azure || 0), 0))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   TooltipProps
// } from "recharts";
// import { Button } from "@/components/ui/button";
// import { RefreshCw, Calendar, X, Check } from "lucide-react";
// import { useState, useEffect } from "react";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { Calendar as CalendarComponent } from "@/components/ui/calendar";
// import { format } from "date-fns";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// // Sample data for different time views
// const dailyData = [
//   { name: '1', AWS: 150, GCP: 80, Azure: 60, total: 290 },
//   { name: '2', AWS: 160, GCP: 85, Azure: 65, total: 310 },
//   { name: '3', AWS: 145, GCP: 90, Azure: 70, total: 305 },
//   { name: '4', AWS: 170, GCP: 95, Azure: 75, total: 340 },
//   { name: '5', AWS: 180, GCP: 100, Azure: 80, total: 360 },
//   { name: '6', AWS: 190, GCP: 110, Azure: 85, total: 385 },
//   { name: '7', AWS: 200, GCP: 115, Azure: 90, total: 405 },
//   { name: '8', AWS: 210, GCP: 120, Azure: 95, total: 425 },
//   { name: '9', AWS: 220, GCP: 125, Azure: 100, total: 445 },
//   { name: '10', AWS: 230, GCP: 130, Azure: 105, total: 465 },
//   { name: '11', AWS: 240, GCP: 135, Azure: 110, total: 485 },
//   { name: '12', AWS: 250, GCP: 140, Azure: 115, total: 505 },
//   { name: '13', AWS: 260, GCP: 145, Azure: 120, total: 525 },
//   { name: '14', AWS: 270, GCP: 150, Azure: 125, total: 545 },
// ];

// const weeklyData = [
//   { name: 'W1', AWS: 1050, GCP: 580, Azure: 420, total: 2050 },
//   { name: 'W2', AWS: 1200, GCP: 650, Azure: 480, total: 2330 },
//   { name: 'W3', AWS: 1350, GCP: 720, Azure: 540, total: 2610 },
//   { name: 'W4', AWS: 1420, GCP: 780, Azure: 590, total: 2790 },
// ];

// const monthlyData = [
//   { name: 'Jan', AWS: 4000, GCP: 2400, Azure: 1800, total: 8200 },
//   { name: 'Feb', AWS: 4200, GCP: 2800, Azure: 2000, total: 9000 },
//   { name: 'Mar', AWS: 4500, GCP: 3000, Azure: 2200, total: 9700 },
//   { name: 'Apr', AWS: 4100, GCP: 2900, Azure: 2100, total: 9100 },
//   { name: 'May', AWS: 4700, GCP: 3200, Azure: 2400, total: 10300 },
//   { name: 'Jun', AWS: 5000, GCP: 3400, Azure: 2600, total: 11000 },
//   { name: 'Jul', AWS: 5200, GCP: 3600, Azure: 2800, total: 11600 },
//   { name: 'Aug', AWS: 5400, GCP: 3800, Azure: 3000, total: 12200 },
//   { name: 'Sep', AWS: 5600, GCP: 4000, Azure: 3200, total: 12800 },
//   { name: 'Oct', AWS: 5800, GCP: 4200, Azure: 3400, total: 13400 },
//   { name: 'Nov', AWS: 6000, GCP: 4400, Azure: 3600, total: 14000 },
//   { name: 'Dec', AWS: 6200, GCP: 4600, Azure: 3800, total: 14600 },
// ];

// const yearlyData = [
//   { name: '2020', AWS: 42000, GCP: 28000, Azure: 18000, total: 88000 },
//   { name: '2021', AWS: 46000, GCP: 32000, Azure: 22000, total: 100000 },
//   { name: '2022', AWS: 52000, GCP: 36000, Azure: 26000, total: 114000 },
//   { name: '2023', AWS: 58000, GCP: 40000, Azure: 30000, total: 128000 },
//   { name: '2024', AWS: 64000, GCP: 44000, Azure: 34000, total: 142000 },
// ];

// // Mock data for custom date range and period filters
// const generateCustomRangeData = (days) => {
//   return Array.from({ length: days }, (_, i) => ({
//     name: (i + 1).toString(),
//     AWS: 150 + Math.floor(Math.random() * 150),
//     GCP: 80 + Math.floor(Math.random() * 100),
//     Azure: 60 + Math.floor(Math.random() * 80),
//     get total() { return this.AWS + this.GCP + this.Azure; }
//   }));
// };

// const formatCurrency = (value: number) => {
//   return new Intl.NumberFormat('en-US', {
//     style: 'currency',
//     currency: 'USD',
//     minimumFractionDigits: 0,
//   }).format(value);
// };

// const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
//   if (active && payload && payload.length) {
//     return (
//       <div className="bg-white p-3 border rounded-md shadow-md">
//         <p className="font-medium">{`${label}`}</p>
//         {payload.map((entry) => (
//           <p key={entry.name} style={{ color: entry.color }}>
//             {`${entry.name}: ${formatCurrency(entry.value as number)}`}
//           </p>
//         ))}
//       </div>
//     );
//   }
//   return null;
// };

// type TimeView = 'daily' | 'weekly' | 'monthly' | 'yearly' | 'lastDay' | 'lastWeek' | 'lastMonth' | 'last6Months' | 'custom';

// const periodOptions = [
//   { value: 'daily', label: 'Daily' },
//   { value: 'weekly', label: 'Weekly' },
//   { value: 'monthly', label: 'Monthly' },
//   { value: 'yearly', label: 'Yearly' },
//   { value: 'lastDay', label: 'Last Day' },
//   { value: 'lastWeek', label: 'Last Week' },
//   { value: 'lastMonth', label: 'Last Month' },
//   { value: 'last6Months', label: 'Last 6 Months' },
//   { value: 'custom', label: 'Custom Range' },
// ];

// export function CostOverviewCard() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [timeView, setTimeView] = useState<TimeView>('monthly');
//   const [dateRange, setDateRange] = useState<{ from: Date; to: Date | undefined }>({
//     from: new Date(new Date().setDate(new Date().getDate() - 30)),
//     to: new Date(),
//   });
//   const [customData, setCustomData] = useState([]);

//   useEffect(() => {
//     if (timeView === 'custom' && dateRange.from && dateRange.to) {
//       // Calculate days between dates
//       const diffTime = Math.abs(dateRange.to.getTime() - dateRange.from.getTime());
//       const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
//       setCustomData(generateCustomRangeData(diffDays));
//     }
//   }, [timeView, dateRange]);
  
//   const refreshData = () => {
//     setIsLoading(true);
//     // Simulate API call
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 1500);
//   };

//   const getDataByTimeView = () => {
//     switch (timeView) {
//       case 'daily':
//         return dailyData;
//       case 'weekly':
//         return weeklyData;
//       case 'monthly':
//         return monthlyData;
//       case 'yearly':
//         return yearlyData;
//       case 'lastDay':
//         return dailyData.slice(-1);
//       case 'lastWeek':
//         return dailyData.slice(-7);
//       case 'lastMonth':
//         return dailyData.slice(-30) || dailyData;
//       case 'last6Months':
//         return monthlyData.slice(-6);
//       case 'custom':
//         return customData;
//       default:
//         return monthlyData;
//     }
//   };

//   const getYAxisTickFormatter = () => {
//     const data = getDataByTimeView();
//     const maxValue = Math.max(...data.map(item => item.total));
    
//     if (maxValue > 1000000) {
//       return (value: number) => `$${value / 1000000}M`;
//     } else if (maxValue > 1000) {
//       return (value: number) => `$${value / 1000}k`;
//     }
//     return (value: number) => `$${value}`;
//   };

//   const getCardDescription = () => {
//     switch (timeView) {
//       case 'daily':
//         return 'Daily spending across cloud providers';
//       case 'weekly':
//         return 'Weekly spending across cloud providers';
//       case 'monthly':
//         return 'Monthly spending across cloud providers';
//       case 'yearly':
//         return 'Yearly spending across cloud providers';
//       case 'lastDay':
//         return 'Last day spending across cloud providers';
//       case 'lastWeek':
//         return 'Last week spending across cloud providers';
//       case 'lastMonth':
//         return 'Last month spending across cloud providers';
//       case 'last6Months':
//         return 'Last 6 months spending across cloud providers';
//       case 'custom':
//         return `Custom range spending: ${format(dateRange.from, 'PP')} - ${dateRange.to ? format(dateRange.to, 'PP') : 'Present'}`;
//       default:
//         return 'Monthly spending across cloud providers';
//     }
//   };

//   return (
//     <Card className="col-span-3">
//       <CardHeader className="flex flex-row items-center justify-between">
//         <div>
//           <CardTitle>Cost Overview</CardTitle>
//           <CardDescription>
//             {getCardDescription()}
//           </CardDescription>
//         </div>
//         <div className="flex items-center gap-2">
//           <Select value={timeView} onValueChange={(value) => setTimeView(value as TimeView)}>
//             <SelectTrigger className="w-36">
//               <SelectValue placeholder="Select period" />
//             </SelectTrigger>
//             <SelectContent>
//               {periodOptions.map((option) => (
//                 <SelectItem key={option.value} value={option.value}>
//                   {option.label}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
          
//           {timeView === 'custom' && (
//             <Popover>
//               <PopoverTrigger asChild>
//                 <Button variant="outline" size="sm" className="ml-2 flex items-center">
//                   <Calendar className="h-4 w-4 mr-2" />
//                   {dateRange.from && format(dateRange.from, 'PP')} - 
//                   {dateRange.to ? format(dateRange.to, 'PP') : 'Present'}
//                 </Button>
//               </PopoverTrigger>
//               <PopoverContent className="w-auto p-0" align="end">
//                 <CalendarComponent
//                   mode="range"
//                   defaultMonth={dateRange.from}
//                   selected={dateRange}
//                   onSelect={(range) => setDateRange(range)}
//                   numberOfMonths={2}
//                   className="p-3"
//                 />
//                 <div className="flex items-center justify-between p-3 border-t">
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     onClick={() => setDateRange({
//                       from: new Date(new Date().setDate(new Date().getDate() - 30)),
//                       to: new Date(),
//                     })}
//                   >
//                     <X className="h-4 w-4 mr-1" />
//                     Reset
//                   </Button>
//                   <Button size="sm">
//                     <Check className="h-4 w-4 mr-1" />
//                     Apply
//                   </Button>
//                 </div>
//               </PopoverContent>
//             </Popover>
//           )}
          
//           <Button 
//             variant="outline" 
//             size="sm" 
//             onClick={refreshData} 
//             disabled={isLoading}
//             className="ml-2"
//           >
//             <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
//             Refresh
//           </Button>
//         </div>
//       </CardHeader>
//       <CardContent>
//         <div className="h-[300px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <LineChart
//               data={getDataByTimeView()}
//               margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//               <XAxis dataKey="name" />
//               <YAxis
//                 tickFormatter={getYAxisTickFormatter()}
//               />
//               <Tooltip content={<CustomTooltip />} />
//               <Line
//                 type="monotone"
//                 dataKey="AWS"
//                 stroke="#FF9900"
//                 strokeWidth={2}
//                 dot={{ r: 3 }}
//                 activeDot={{ r: 6 }}
//               />
//               <Line
//                 type="monotone"
//                 dataKey="GCP"
//                 stroke="green"
//                 strokeWidth={2}
//                 dot={{ r: 3 }}
//                 activeDot={{ r: 6 }}
//               />
//               <Line
//                 type="monotone"
//                 dataKey="Azure"
//                 stroke="#0078D4"
//                 strokeWidth={2}
//                 dot={{ r: 3 }}
//                 activeDot={{ r: 6 }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }
