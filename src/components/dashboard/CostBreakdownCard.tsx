
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
// import { Badge } from "@/components/ui/badge";

// const data = [
//   { name: 'AWS', value: 6500, color: '#FF9900' },
//   { name: 'GCP', value: 3800, color: 'green' },
//   { name: 'Azure', value: 2900, color: '#0078D4' },
// ];

// export function CostBreakdownCard() {
//   const total = data.reduce((sum, item) => sum + item.value, 0);

//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
//     const RADIAN = Math.PI / 180;
//     const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
//     const x = cx + radius * Math.cos(-midAngle * RADIAN);
//     const y = cy + radius * Math.sin(-midAngle * RADIAN);

//     return (
//       <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central">
//         {`${(percent * 100).toFixed(0)}%`}
//       </text>
//     );
//   };

//   return (
//     <Card className="col-span-1">
//       <CardHeader>
//         <CardTitle>Cost Breakdown</CardTitle>
//         <CardDescription>Total: {formatCurrency(total)} this month</CardDescription>
//       </CardHeader>
//       <CardContent>
//         <div className="h-[200px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={data}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={false}
//                 label={renderCustomizedLabel}
//                 outerRadius={80}
//                 fill="#8884d8"
//                 dataKey="value"
//               >
//                 {data.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={entry.color} />
//                 ))}
//               </Pie>
//               <Tooltip
//                 formatter={(value: number) => [formatCurrency(value), 'Cost']}
//               />
//               <Legend />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         <div className="grid grid-cols-3 gap-2 mt-4">
//           {data.map((item) => (
//             <div key={item.name} className="flex flex-col items-center">
//               <Badge variant="outline" style={{ borderColor: item.color, color: item.color }}>
//                 {item.name}
//               </Badge>
//               <p className="text-sm mt-1 font-medium">{formatCurrency(item.value)}</p>
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, Calendar, X, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format, subDays, subWeeks, subMonths, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfDay, endOfDay } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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

// Data generators for different time periods
const generateCostData = (period: TimeView, customRange?: { from: Date; to: Date | undefined }) => {
  const now = new Date();
  let multiplier = 1;
  
  // Adjust multiplier based on time period
  switch (period) {
    case 'today':
    case 'yesterday':
      multiplier = 0.033; // ~1/30th of monthly
      break;
    case 'thisWeek':
    case 'lastWeek':
      multiplier = 0.23; // ~1/4.3 of monthly
      break;
    case 'thisMonth':
    case 'lastMonth':
      multiplier = 1;
      break;
    case 'last3Months':
      multiplier = 3;
      break;
    case 'last6Months':
      multiplier = 6;
      break;
    case 'custom':
      if (customRange?.from && customRange?.to) {
        const diffTime = Math.abs(customRange.to.getTime() - customRange.from.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        multiplier = diffDays / 30; // Normalize to monthly baseline
      }
      break;
  }

  // Base monthly values
  const baseAWS = 6500;
  const baseGCP = 3800;
  const baseAzure = 2900;

  // Add some randomness while maintaining proportions
  const variation = 0.1; // 10% variation
  const awsValue = Math.round(baseAWS * multiplier * (1 + (Math.random() - 0.5) * variation));
  const gcpValue = Math.round(baseGCP * multiplier * (1 + (Math.random() - 0.5) * variation));
  const azureValue = Math.round(baseAzure * multiplier * (1 + (Math.random() - 0.5) * variation));

  return [
    { name: 'AWS', value: awsValue, color: '#FF9900' },
    { name: 'GCP', value: gcpValue, color: 'green' },
    { name: 'Azure', value: azureValue, color: '#0078D4' },
  ];
};

export function CostBreakdownCard() {
  const [isLoading, setIsLoading] = useState(false);
  const [timeView, setTimeView] = useState<TimeView>('thisMonth');
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date | undefined }>({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  });
  const [data, setData] = useState(generateCostData('thisMonth'));

  // Get the earliest selectable date (6 months ago)
  const sixMonthsAgo = subMonths(startOfDay(new Date()), 6);
  const today = endOfDay(new Date());

  useEffect(() => {
    setData(generateCostData(timeView, dateRange));
  }, [timeView, dateRange]);

  const total = data.reduce((sum, item) => sum + item.value, 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const refreshData = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setData(generateCostData(timeView, dateRange));
      setIsLoading(false);
    }, 1500);
  };

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="bold">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const getCardDescription = () => {
    const now = new Date();
    
    switch (timeView) {
      case 'today':
        return `Total: ${formatCurrency(total)} today (${format(now, 'MMM dd, yyyy')})`;
      case 'yesterday':
        return `Total: ${formatCurrency(total)} yesterday (${format(subDays(now, 1), 'MMM dd, yyyy')})`;
      case 'thisWeek':
        return `Total: ${formatCurrency(total)} this week (${format(startOfWeek(now), 'MMM dd')} - ${format(now, 'MMM dd')})`;
      case 'thisMonth':
        return `Total: ${formatCurrency(total)} this month (${format(now, 'MMMM yyyy')})`;
      case 'lastWeek':
        const lastWeekStart = startOfWeek(subWeeks(now, 1));
        const lastWeekEnd = endOfWeek(subWeeks(now, 1));
        return `Total: ${formatCurrency(total)} last week (${format(lastWeekStart, 'MMM dd')} - ${format(lastWeekEnd, 'MMM dd')})`;
      case 'lastMonth':
        const lastMonth = subMonths(now, 1);
        return `Total: ${formatCurrency(total)} last month (${format(lastMonth, 'MMMM yyyy')})`;
      case 'last3Months':
        return `Total: ${formatCurrency(total)} last 3 months (${format(subMonths(now, 2), 'MMM')} - ${format(now, 'MMM yyyy')})`;
      case 'last6Months':
        return `Total: ${formatCurrency(total)} last 6 months (${format(subMonths(now, 5), 'MMM')} - ${format(now, 'MMM yyyy')})`;
      case 'custom':
        if (dateRange.from && dateRange.to) {
          return `Total: ${formatCurrency(total)} custom range (${format(dateRange.from, 'MMM dd')} - ${format(dateRange.to, 'MMM dd, yyyy')})`;
        }
        return `Total: ${formatCurrency(total)} custom range`;
      default:
        return `Total: ${formatCurrency(total)} this month`;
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

  const getProviderPercentage = (value: number) => {
    return ((value / total) * 100).toFixed(1);
  };

  return (
    <Card className="col-span-1">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Cost Breakdown</CardTitle>
          <div className="flex items-center gap-2">
            <Select value={timeView} onValueChange={handlePeriodChange}>
              <SelectTrigger className="w-32 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {periodOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="text-xs">
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={refreshData} 
              disabled={isLoading}
              className="h-8 w-8 p-0"
            >
              <RefreshCw className={`h-3 w-3 ${isLoading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>
        <CardDescription className="text-sm">
          {getCardDescription()}
        </CardDescription>
        
        {timeView === 'custom' && (
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="mt-2 flex items-center text-xs">
                <Calendar className="h-3 w-3 mr-1" />
                {dateRange.from && format(dateRange.from, 'MMM dd')} - 
                {dateRange.to ? format(dateRange.to, 'MMM dd') : 'Present'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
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
                  className="text-xs"
                >
                  <X className="h-3 w-3 mr-1" />
                  Reset
                </Button>
                <Button size="sm" className="text-xs">
                  <Check className="h-3 w-3 mr-1" />
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={75}
                fill="#8884d8"
                dataKey="value"
                strokeWidth={2}
                stroke="#fff"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [formatCurrency(value), 'Cost']}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 gap-3 mt-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold">{formatCurrency(item.value)}</div>
                <div className="text-xs text-muted-foreground">{getProviderPercentage(item.value)}%</div>
              </div>
            </div>
          ))}
        </div>

        {/* Cost Trend Indicator */}
        <div className="mt-4 pt-3 border-t">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Highest Cost:</span>
            <span className="font-medium" style={{ color: data[0]?.color }}>
              {data.sort((a, b) => b.value - a.value)[0]?.name} ({getProviderPercentage(data.sort((a, b) => b.value - a.value)[0]?.value)}%)
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
            <span>Average per Provider:</span>
            <span className="font-medium">
              {formatCurrency(total / data.length)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}