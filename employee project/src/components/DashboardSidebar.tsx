import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Clock,
  ListTodo,
  BarChart3,
  Users,
  Settings,
  LogOut,
  Building2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group',
          isActive
            ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg'
            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
        )
      }
    >
      <span className="transition-transform group-hover:scale-110">{icon}</span>
      <span className="font-medium">{label}</span>
    </NavLink>
  );
};

const DashboardSidebar: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  return (
    <aside className="w-64 min-h-screen bg-sidebar flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-sidebar-primary flex items-center justify-center">
            <Building2 className="h-6 w-6 text-sidebar-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-sidebar-foreground">WorkFlow</span>
        </div>
      </div>

      <Separator className="bg-sidebar-border" />

      {/* Navigation */}
      <ScrollArea className="flex-1 px-4 py-6">
        <nav className="space-y-2">
          <SidebarItem
            to="/dashboard"
            icon={<LayoutDashboard className="h-5 w-5" />}
            label="Dashboard"
          />
          <SidebarItem
            to="/dashboard/attendance"
            icon={<Clock className="h-5 w-5" />}
            label="Attendance"
          />
          <SidebarItem
            to="/dashboard/work"
            icon={<ListTodo className="h-5 w-5" />}
            label="All Tasks"
          />
          <SidebarItem
            to="/dashboard/pending"
            icon={<AlertCircle className="h-5 w-5" />}
            label="Pending Work"
          />
          <SidebarItem
            to="/dashboard/completed"
            icon={<CheckCircle2 className="h-5 w-5" />}
            label="Completed"
          />
          <SidebarItem
            to="/dashboard/analytics"
            icon={<BarChart3 className="h-5 w-5" />}
            label="Analytics"
          />
          <SidebarItem
            to="/dashboard/employees"
            icon={<Users className="h-5 w-5" />}
            label="Employees"
          />
        </nav>

        <Separator className="my-6 bg-sidebar-border" />

        <nav className="space-y-2">
          <SidebarItem
            to="/dashboard/settings"
            icon={<Settings className="h-5 w-5" />}
            label="Settings"
          />
        </nav>
      </ScrollArea>

      {/* User section */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="h-10 w-10 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-sm font-semibold text-sidebar-accent-foreground">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {user?.user_metadata?.full_name || 'User'}
            </p>
            <p className="text-xs text-sidebar-foreground/60 truncate">
              {user?.email}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={handleSignOut}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
