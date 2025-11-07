
// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import { 
//   Home, 
//   Server, 
//   Network, 
//   Tag, 
//   BarChart3, 
//   Settings, 
//   LogOut,
//   ChevronLeft,
//   ChevronRight
// } from 'lucide-react';

// interface NavItemProps {
//   icon: React.ElementType;
//   title: string;
//   to: string;
//   isCollapsed: boolean;
//   isActive: boolean;
// }

// const NavItem = ({ icon: Icon, title, to, isCollapsed, isActive }: NavItemProps) => {
//   return (
//     <Button
//       asChild
//       variant="ghost"
//       className={cn(
//         "w-full justify-start gap-2 my-1 font-normal",
//         isActive 
//           ? "bg-sidebar-accent text-sidebar-accent-foreground" 
//           : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
//         isCollapsed && "px-2"
//       )}
//     >
//       <Link to={to}>
//         <Icon size={20} />
//         {!isCollapsed && <span>{title}</span>}
//       </Link>
//     </Button>
//   );
// };

// export function Sidebar() {
//   const [collapsed, setCollapsed] = useState(false);
//   const location = useLocation();
  
//   const isActive = (path: string) => {
//     return location.pathname === path;
//   };

//   return (
//     <div
//       className={cn(
//         "flex flex-col bg-sidebar h-screen sticky top-0 border-r border-sidebar-border transition-all duration-300",
//         collapsed ? "w-16" : "w-64"
//       )}
//     >
//       <div className="flex items-center justify-between p-4">
//         {!collapsed && (
//           <div className="flex items-center gap-2">
//             <BarChart3 size={24} className="text-sidebar-primary" />
//             <h1 className="text-sidebar-foreground text-lg font-semibold">Cloud Billing</h1>
//           </div>
//         )}
        
//         <Button 
//           variant="ghost" 
//           size="icon" 
//           className={cn(
//             "text-sidebar-foreground hover:bg-sidebar-accent/50",
//             collapsed && "mx-auto"
//           )}
//           onClick={() => setCollapsed(!collapsed)}
//         >
//           {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
//         </Button>
//       </div>
      
//       <div className="px-2 py-4 flex-1 overflow-y-auto">
//         <NavItem
//           icon={Home}
//           title="Dashboard"
//           to="/"
//           isCollapsed={collapsed}
//           isActive={isActive("/")}
//         />
//         <NavItem
//           icon={Tag}
//           title="Resources"
//           to="/resources"
//           isCollapsed={collapsed}
//           isActive={isActive("/resources")}
//         />
//         <NavItem
//           icon={Server}
//           title="VMs"
//           to="/vms"
//           isCollapsed={collapsed}
//           isActive={isActive("/vms")}
//         />
//         <NavItem
//           icon={Network}
//           title="Network"
//           to="/network"
//           isCollapsed={collapsed}
//           isActive={isActive("/network")}
//         />
//         <NavItem
//           icon={Settings}
//           title="Settings"
//           to="/settings"
//           isCollapsed={collapsed}
//           isActive={isActive("/settings")}
//         />
//       </div>
      
//       <div className="p-2 mt-auto border-t border-sidebar-border">
//         <Button 
//           variant="ghost" 
//           className={cn(
//             "w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
//             collapsed && "px-2 justify-center"
//           )}
//         >
//           <LogOut size={20} />
//           {!collapsed && <span>Logout</span>}
//         </Button>
//       </div>
//     </div>
//   );
// }


// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import { 
//   Home, 
//   Server, 
//   Network, 
//   Tag, 
//   BarChart3, 
//   Settings, 
//   LogOut,
//   ChevronLeft,
//   ChevronRight
// } from 'lucide-react';

// interface NavItemProps {
//   icon: React.ElementType;
//   title: string;
//   to: string;
//   isCollapsed: boolean;
//   isActive: boolean;
// }

// const NavItem = ({ icon: Icon, title, to, isCollapsed, isActive }: NavItemProps) => {
//   return (
//     <Button
//       asChild
//       variant="ghost"
//       className={cn(
//         "w-full justify-start gap-2 my-1 font-normal transition-colors duration-200",
//         isActive 
//           ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" 
//           : "text-gray-600 hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-blue-900/20 dark:hover:text-blue-300",
//         isCollapsed ? "px-2" : "px-3 py-2"
//       )}
//     >
//       <Link to={to} className="flex items-center">
//         <Icon size={20} className={isActive ? "text-blue-600 dark:text-blue-400" : ""} />
//         {!isCollapsed && <span className="ml-2">{title}</span>}
//       </Link>
//     </Button>
//   );
// };

// export function Sidebar() {
//   const [collapsed, setCollapsed] = useState(false);
//   const location = useLocation();
  
//   const isActive = (path: string) => {
//     return location.pathname === path;
//   };

//   return (
//     <div
//       className={cn(
//         "flex flex-col bg-gray-50 dark:bg-gray-900 h-screen sticky top-0 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 shadow-sm",
//         collapsed ? "w-16" : "w-64"
//       )}
//     >
//       <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
//         {!collapsed && (
//           <div className="flex items-center gap-2">
//             <BarChart3 size={24} className="text-blue-600 dark:text-blue-400" />
//             <h1 className="text-gray-800 dark:text-gray-100 text-lg font-semibold">Cloud Billing</h1>
//           </div>
//         )}
//         {collapsed && (
//           <div className="mx-auto">
//             <BarChart3 size={24} className="text-blue-600 dark:text-blue-400" />
//           </div>
//         )}
        
//         <Button 
//           variant="ghost" 
//           size="icon" 
//           className={cn(
//             "text-gray-500 hover:bg-blue-50 hover:text-blue-600 rounded-full dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-blue-400",
//             collapsed && "absolute right-2 top-4"
//           )}
//           onClick={() => setCollapsed(!collapsed)}
//         >
//           {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
//         </Button>
//       </div>
      
//       <div className="px-2 py-4 flex-1 overflow-y-auto">
//         <div className={cn("mb-4", !collapsed && "px-2")}>
//           {!collapsed && <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">MAIN MENU</p>}
//           <NavItem
//             icon={Home}
//             title="Dashboard"
//             to="/"
//             isCollapsed={collapsed}
//             isActive={isActive("/")}
//           />
//         </div>

//         <div className={cn("mb-4", !collapsed && "px-2")}>
//           {!collapsed && <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">RESOURCES</p>}
//           <NavItem
//             icon={Tag}
//             title="Resources"
//             to="/resources"
//             isCollapsed={collapsed}
//             isActive={isActive("/resources")}
//           />
//           <NavItem
//             icon={Server}
//             title="VMs"
//             to="/vms"
//             isCollapsed={collapsed}
//             isActive={isActive("/vms")}
//           />
//           <NavItem
//             icon={Network}
//             title="Network"
//             to="/network"
//             isCollapsed={collapsed}
//             isActive={isActive("/network")}
//           />
//         </div>
        
//         <div className={cn("mb-4", !collapsed && "px-2")}>
//           {!collapsed && <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">SYSTEM</p>}
//           <NavItem
//             icon={Settings}
//             title="Settings"
//             to="/settings"
//             isCollapsed={collapsed}
//             isActive={isActive("/settings")}
//           />
//         </div>
//       </div>
      
//       <div className="p-3 mt-auto border-t border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800/50">
//         <Button 
//           variant="ghost" 
//           className={cn(
//             "w-full justify-start gap-2 text-gray-600 hover:bg-red-50 hover:text-red-600 dark:text-gray-300 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors duration-200",
//             collapsed && "px-2 justify-center"
//           )}
//         >
//           <LogOut size={20} />
//           {!collapsed && <span>Logout</span>}
//         </Button>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  Home, 
  Server, 
  Network, 
  Tag, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface NavItemProps {
  icon: React.ElementType;
  title: string;
  to: string;
  isCollapsed: boolean;
  isActive: boolean;
}

const NavItem = ({ icon: Icon, title, to, isCollapsed, isActive }: NavItemProps) => {
  return (
    <Button
      asChild
      variant="ghost"
      className={cn(
        "w-full justify-start gap-2 my-1 font-normal transition-colors duration-200",
        isActive 
          ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" 
          : "text-gray-600 hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-blue-900/20 dark:hover:text-blue-300",
        isCollapsed ? "px-2" : "px-3 py-2"
      )}
    >
      <Link to={to} className="flex items-center">
        <Icon size={20} className={isActive ? "text-blue-600 dark:text-blue-400" : ""} />
        {!isCollapsed && <span className="ml-2">{title}</span>}
      </Link>
    </Button>
  );
};

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    navigate('componenents/auth/Loginpage.tsx', { replace: true });
  };

  return (
    <div
      className={cn(
        "flex flex-col bg-gray-50 dark:bg-gray-900 h-screen sticky top-0 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 shadow-sm",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <BarChart3 size={24} className="text-blue-600 dark:text-blue-400" />
            <h1 className="text-gray-800 dark:text-gray-100 text-lg font-semibold">Cloud Billing</h1>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto">
            <BarChart3 size={24} className="text-blue-600 dark:text-blue-400" />
          </div>
        )}
        
        <Button 
          variant="ghost" 
          size="icon" 
          className={cn(
            "text-gray-500 hover:bg-blue-50 hover:text-blue-600 rounded-full dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-blue-400",
            collapsed && "absolute right-2 top-4"
          )}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>
      
      <div className="px-2 py-4 flex-1 overflow-y-auto">
        <div className={cn("mb-4", !collapsed && "px-2")}>
          {!collapsed && <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">MAIN MENU</p>}
          <NavItem
            icon={Home}
            title="Dashboard"
            to="/"
            isCollapsed={collapsed}
            isActive={isActive("/")}
          />
        </div>

        <div className={cn("mb-4", !collapsed && "px-2")}>
          {!collapsed && <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">RESOURCES</p>}
          <NavItem
            icon={Tag}
            title="Resources"
            to="/resources"
            isCollapsed={collapsed}
            isActive={isActive("/resources")}
          />
          <NavItem
            icon={Server}
            title="VMs"
            to="/vms"
            isCollapsed={collapsed}
            isActive={isActive("/vms")}
          />
          <NavItem
            icon={Network}
            title="Network"
            to="/network"
            isCollapsed={collapsed}
            isActive={isActive("/network")}
          />
        </div>
        
        <div className={cn("mb-4", !collapsed && "px-2")}>
          {!collapsed && <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">SYSTEM</p>}
          <NavItem
            icon={Settings}
            title="Settings"
            to="/settings"
            isCollapsed={collapsed}
            isActive={isActive("/settings")}
          />
        </div>
      </div>
      
      <div className="p-3 mt-auto border-t border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800/50">
        <Button 
          variant="ghost" 
          className={cn(
            "w-full justify-start gap-2 text-gray-600 hover:bg-red-50 hover:text-red-600 dark:text-gray-300 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors duration-200",
            collapsed && "px-2 justify-center"
          )}
          onClick={handleLogout}
        >
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>
    </div>
  );
}