import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, User, Calendar, Trophy, Star } from 'lucide-react';

const completedTasks = [
  { id: 1, title: 'Team Building Event Planning', assignee: 'Sarah Wilson', completedDate: '2024-01-15', priority: 'low' },
  { id: 2, title: 'Annual Budget Proposal', assignee: 'John Doe', completedDate: '2024-01-14', priority: 'high' },
  { id: 3, title: 'Website Redesign Phase 1', assignee: 'Jane Smith', completedDate: '2024-01-13', priority: 'high' },
  { id: 4, title: 'Vendor Contract Review', assignee: 'Mike Johnson', completedDate: '2024-01-12', priority: 'medium' },
  { id: 5, title: 'Employee Training Sessions', assignee: 'Sarah Wilson', completedDate: '2024-01-11', priority: 'medium' },
  { id: 6, title: 'Q3 Performance Reviews', assignee: 'John Doe', completedDate: '2024-01-10', priority: 'high' },
  { id: 7, title: 'Office Equipment Upgrade', assignee: 'Mike Johnson', completedDate: '2024-01-09', priority: 'low' },
  { id: 8, title: 'Social Media Campaign', assignee: 'Jane Smith', completedDate: '2024-01-08', priority: 'medium' },
];

const topPerformers = [
  { name: 'John Doe', completed: 12, avatar: 'JD' },
  { name: 'Jane Smith', completed: 10, avatar: 'JS' },
  { name: 'Sarah Wilson', completed: 8, avatar: 'SW' },
];

const CompletedWork: React.FC = () => {
  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-destructive/10 text-destructive border-0">High</Badge>;
      case 'medium':
        return <Badge className="bg-warning/10 text-warning border-0">Medium</Badge>;
      case 'low':
        return <Badge className="bg-success/10 text-success border-0">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Completed Work</h1>
        <p className="text-muted-foreground mt-1">Tasks that have been successfully finished</p>
      </div>

      {/* Stats and Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="h-16 w-16 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
                <p className="text-3xl font-bold text-foreground">{completedTasks.length}</p>
                <p className="text-sm text-muted-foreground">This Month</p>
              </div>
              <div className="text-center">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Trophy className="h-8 w-8 text-primary" />
                </div>
                <p className="text-3xl font-bold text-foreground">156</p>
                <p className="text-sm text-muted-foreground">This Quarter</p>
              </div>
              <div className="text-center">
                <div className="h-16 w-16 rounded-2xl bg-warning/10 flex items-center justify-center mx-auto mb-3">
                  <Star className="h-8 w-8 text-warning" />
                </div>
                <p className="text-3xl font-bold text-foreground">94%</p>
                <p className="text-sm text-muted-foreground">On-Time Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Performers */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Trophy className="h-5 w-5 text-warning" />
              Top Performers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPerformers.map((performer, index) => (
                <div key={performer.name} className="flex items-center gap-3">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                    index === 0 ? 'bg-warning/20 text-warning' :
                    index === 1 ? 'bg-muted text-muted-foreground' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    {performer.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{performer.name}</p>
                  </div>
                  <Badge variant="secondary">{performer.completed} tasks</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Completed Tasks List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-success" />
            Recently Completed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className="p-4 rounded-lg bg-success/5 border border-success/20 hover:bg-success/10 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-success/10 flex items-center justify-center mt-0.5">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{task.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="h-4 w-4" />
                          {task.assignee}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          Completed: {task.completedDate}
                        </div>
                      </div>
                    </div>
                  </div>
                  {getPriorityBadge(task.priority)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompletedWork;
