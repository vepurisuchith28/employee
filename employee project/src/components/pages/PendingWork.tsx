import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Clock, User, Calendar } from 'lucide-react';

const pendingTasks = [
  { id: 1, title: 'Client Presentation Slides', assignee: 'Jane Smith', priority: 'high', dueDate: '2024-01-18', daysLeft: 3 },
  { id: 2, title: 'Update Employee Handbook', assignee: 'Mike Johnson', priority: 'medium', dueDate: '2024-01-25', daysLeft: 10 },
  { id: 3, title: 'Database Optimization', assignee: 'Mike Johnson', priority: 'high', dueDate: '2024-01-22', daysLeft: 7 },
  { id: 4, title: 'Security Audit Report', assignee: 'Sarah Wilson', priority: 'high', dueDate: '2024-01-19', daysLeft: 4 },
  { id: 5, title: 'Marketing Campaign Review', assignee: 'John Doe', priority: 'medium', dueDate: '2024-01-28', daysLeft: 13 },
  { id: 6, title: 'New Feature Documentation', assignee: 'Jane Smith', priority: 'low', dueDate: '2024-01-30', daysLeft: 15 },
];

const PendingWork: React.FC = () => {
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

  const getUrgencyClass = (daysLeft: number) => {
    if (daysLeft <= 3) return 'border-l-destructive';
    if (daysLeft <= 7) return 'border-l-warning';
    return 'border-l-success';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Pending Work</h1>
        <p className="text-muted-foreground mt-1">Tasks that need your attention</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {pendingTasks.filter(t => t.daysLeft <= 3).length}
                </p>
                <p className="text-sm text-muted-foreground">Urgent (≤3 days)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {pendingTasks.filter(t => t.daysLeft > 3 && t.daysLeft <= 7).length}
                </p>
                <p className="text-sm text-muted-foreground">This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {pendingTasks.filter(t => t.daysLeft > 7).length}
                </p>
                <p className="text-sm text-muted-foreground">Later</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Tasks List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-primary" />
            All Pending Tasks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pendingTasks
              .sort((a, b) => a.daysLeft - b.daysLeft)
              .map((task) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-lg border-l-4 bg-muted/30 hover:bg-muted/50 transition-colors ${getUrgencyClass(task.daysLeft)}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{task.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="h-4 w-4" />
                          {task.assignee}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          Due: {task.dueDate}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {getPriorityBadge(task.priority)}
                      <span className={`text-sm font-medium ${
                        task.daysLeft <= 3 ? 'text-destructive' : 
                        task.daysLeft <= 7 ? 'text-warning' : 'text-muted-foreground'
                      }`}>
                        {task.daysLeft} days left
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PendingWork;
