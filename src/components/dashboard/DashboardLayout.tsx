import { ReactNode, useState } from "react";
import { CalendarDays, Users, BarChart3, Settings, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { CreateEventDialog } from "@/components/events/CreateEventDialog";

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  action?: ReactNode;
}

const sidebarItems = [
  { icon: BarChart3, label: "Dashboard", href: "/" },
  { icon: CalendarDays, label: "Events", href: "/events" },
  { icon: Users, label: "Students", href: "/students" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export const DashboardLayout = ({ children, title, action }: DashboardLayoutProps) => {
  const location = useLocation();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-card/95 backdrop-blur-sm animate-slide-in">
        <div className="flex h-full flex-col">
          <div className="border-b p-6">
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              Campus Events
            </h1>
            <p className="text-sm text-muted-foreground mt-1">Admin Portal</p>
          </div>
          
          <nav className="flex-1 space-y-2 p-4">
            {sidebarItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Button
                  key={item.label}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start h-11 hover:bg-accent/50",
                    isActive && "bg-accent text-accent-foreground font-medium"
                  )}
                  asChild
                >
                  <Link to={item.href}>
                    <item.icon className="mr-3 h-4 w-4" />
                    {item.label}
                  </Link>
                </Button>
              );
            })}
          </nav>
          
          <div className="border-t p-4">
            <Button className="w-full" size="sm" onClick={() => setShowCreateDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              New Event
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="pl-64">
        <div className="border-b bg-card/50 backdrop-blur-sm">
          <div className="flex h-16 items-center justify-between px-6">
            <h2 className="text-lg font-semibold">{title}</h2>
            {action}
          </div>
        </div>
        
        <div className="p-6 animate-fade-in">
          {children}
        </div>
      </main>
      
      {/* Global Create Event Dialog */}
      <CreateEventDialog 
        open={showCreateDialog} 
        onOpenChange={setShowCreateDialog}
      />
    </div>
  );
};