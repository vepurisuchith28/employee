import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StatCard from '@/components/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Calendar,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const chartData = [
  { name: 'Mon', tasks: 12, completed: 10 },
  { name: 'Tue', tasks: 15, completed: 13 },
  { name: 'Wed', tasks: 18, completed: 15 },
  { name: 'Thu', tasks: 14, completed: 12 },
  { name: 'Fri', tasks: 20, completed: 18 },
  { name: 'Sat', tasks: 8, completed: 8 },
  { name: 'Sun', tasks: 5, completed: 4 },
];

const recentActivities = [
  { id: 1, user: 'John Doe', action: 'Completed task', task: 'Q4 Report', time: '2 min ago' },
  { id: 2, user: 'Jane Smith', action: 'Started working on', task: 'Client Presentation', time: '15 min ago' },
  { id: 3, user: 'Mike Johnson', action: 'Checked in', task: '', time: '1 hour ago' },
  { id: 4, user: 'Sarah Wilson', action: 'Completed task', task: 'Budget Review', time: '2 hours ago' },
];

const DashboardOverview: React.FC = () => {
  const { user } = useAuth();
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          {greeting}, {user?.user_metadata?.full_name || 'there'}! 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening with your team today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Employees"
          value={24}
          icon={<Users className="h-5 w-5" />}
          description="Active members"
          trend={{ value: 12, positive: true }}
        />
        <StatCard
          title="Present Today"
          value={21}
          icon={<Clock className="h-5 w-5" />}
          description="87.5% attendance"
          trend={{ value: 5, positive: true }}
        />
        <StatCard
          title="Tasks Completed"
          value={156}
          icon={<CheckCircle2 className="h-5 w-5" />}
          description="This week"
          trend={{ value: 8, positive: true }}
        />
        <StatCard
          title="Pending Tasks"
          value={23}
          icon={<AlertCircle className="h-5 w-5" />}
          description="Needs attention"
          trend={{ value: 3, positive: false }}
        />
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task Progress Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Weekly Task Progress
              </CardTitle>
              <Badge variant="secondary">This Week</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-muted-foreground" />
                  <YAxis className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="tasks"
                    stroke="hsl(var(--primary))"
                    fillOpacity={1}
                    fill="url(#colorTasks)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="completed"
                    stroke="hsl(var(--success))"
                    fillOpacity={1}
                    fill="url(#colorCompleted)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-primary">
                      {activity.user.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">{activity.user}</span>{' '}
                      {activity.action}{' '}
                      {activity.task && <span className="font-medium">{activity.task}</span>}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Team Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Team Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {[
              { name: 'Development Team', progress: 85, color: 'bg-primary' },
              { name: 'Design Team', progress: 72, color: 'bg-success' },
              { name: 'Marketing Team', progress: 90, color: 'bg-warning' },
              { name: 'Sales Team', progress: 68, color: 'bg-chart-4' },
            ].map((team) => (
              <div key={team.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{team.name}</span>
                  <span className="text-sm text-muted-foreground">{team.progress}%</span>
                </div>
                <Progress value={team.progress} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;
