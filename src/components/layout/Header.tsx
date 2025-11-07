
import React from 'react';
import { 
  Bell, 
  Search, 
  User,
} from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";



export function Header() {
  return (
    <header className="border-b bg-background py-2 px-4 flex items-center justify-between">
      <div className="flex items-center gap-2 w-1/3">
        <div className="relative w-full max-w-sm">
          {/* <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search..." 
            className="pl-8"
          /> */}
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <ProjectCodeSelector />
        
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Bell size={20} />
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-primary/10 text-primary">SS</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">Test User</p>
                <p className="text-xs text-muted-foreground">admin@test.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>View Profile</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* <DropdownMenuItem>
              Log out
            </DropdownMenuItem> */}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

// function ProjectCodeSelector() {
//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button variant="outline" className="gap-2">
//           <span>Project:</span>
//           <span className="font-medium">24-CPR-8532</span>
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent>
//         <DropdownMenuLabel>Filter by Project</DropdownMenuLabel>
//         <DropdownMenuSeparator />
//         <DropdownMenuItem className="font-medium">24-CPR-8532</DropdownMenuItem>
//         <DropdownMenuItem>23-FIN-7392</DropdownMenuItem>
//         <DropdownMenuItem>24-MKT-9127</DropdownMenuItem>
//         <DropdownMenuItem>23-DEV-6284</DropdownMenuItem>
//         <DropdownMenuItem className="justify-center font-medium text-muted-foreground">
//           All Projects
//         </DropdownMenuItem>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );
// }

function ProjectCodeSelector() {
  const projects = [
    { id: "13-KIT-0474", name: "Information Technology" },
    // { id: "23-FIN-7392", name: "Financial Reporting" },
    // { id: "24-MKT-9127", name: "Marketing Strategy" },
    // { id: "23-DEV-6284", name: "Developer Tools" },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <span>Project:</span>
          <span className="font-medium">13-KIT-0474 - Information Technology</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Filter by Project</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {projects.map((project) => (
          <DropdownMenuItem key={project.id}>
            <div className="flex flex-col">
              <span className="font-medium">{project.id}</span>
              <span className="text-sm text-muted-foreground">{project.name}</span>
            </div>
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem className="justify-center font-medium text-muted-foreground">
          All Projects
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
