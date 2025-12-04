import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Clock,
  LogIn,
  LogOut,
  Calendar,
  CheckCircle,
  XCircle,
  Timer,
} from 'lucide-react';

const attendanceHistory = [
  { date: '2024-01-15', checkIn: '09:02 AM', checkOut: '06:15 PM', status: 'present', hours: '9h 13m' },
  { date: '2024-01-14', checkIn: '08:55 AM', checkOut: '06:00 PM', status: 'present', hours: '9h 5m' },
  { date: '2024-01-13', checkIn: '-', checkOut: '-', status: 'weekend', hours: '-' },
  { date: '2024-01-12', checkIn: '-', checkOut: '-', status: 'weekend', hours: '-' },
  { date: '2024-01-11', checkIn: '09:30 AM', checkOut: '05:45 PM', status: 'late', hours: '8h 15m' },
  { date: '2024-01-10', checkIn: '08:45 AM', checkOut: '06:30 PM', status: 'present', hours: '9h 45m' },
  { date: '2024-01-09', checkIn: '-', checkOut: '-', status: 'absent', hours: '-' },
];

const Attendance: React.FC = () => {
  const { toast } = useToast();
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);

  const handleCheckIn = () => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setCheckInTime(timeString);
    setIsCheckedIn(true);
    toast({
      title: "Checked In! ✓",
      description: `You checked in at ${timeString}`,
    });
  };

  const handleCheckOut = () => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setIsCheckedIn(false);
    toast({
      title: "Checked Out!",
      description: `You checked out at ${timeString}. Have a great day!`,
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-success/10 text-success border-0">Present</Badge>;
      case 'late':
        return <Badge className="bg-warning/10 text-warning border-0">Late</Badge>;
      case 'absent':
        return <Badge className="bg-destructive/10 text-destructive border-0">Absent</Badge>;
      case 'weekend':
        return <Badge variant="secondary">Weekend</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Attendance</h1>
        <p className="text-muted-foreground mt-1">Track your daily attendance and work hours</p>
      </div>

      {/* Check In/Out Card */}
      <Card className="overflow-hidden">
        <div className="gradient-primary p-8 text-primary-foreground">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-foreground/80 mb-2">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <h2 className="text-4xl font-bold mb-2">
                {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </h2>
              {isCheckedIn && checkInTime && (
                <p className="text-primary-foreground/80">Checked in at {checkInTime}</p>
              )}
            </div>
            <div className="h-20 w-20 rounded-2xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
              <Clock className="h-10 w-10" />
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="flex-1 h-14 text-lg gradient-primary"
              onClick={handleCheckIn}
              disabled={isCheckedIn}
            >
              <LogIn className="h-5 w-5 mr-2" />
              Check In
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1 h-14 text-lg"
              onClick={handleCheckOut}
              disabled={!isCheckedIn}
            >
              <LogOut className="h-5 w-5 mr-2" />
              Check Out
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Present Days', value: '18', icon: CheckCircle, color: 'text-success' },
          { label: 'Absent Days', value: '1', icon: XCircle, color: 'text-destructive' },
          { label: 'Late Arrivals', value: '2', icon: Timer, color: 'text-warning' },
          { label: 'Total Hours', value: '162h', icon: Clock, color: 'text-primary' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-xl bg-muted flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Attendance History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Attendance History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Check In</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Check Out</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Hours</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceHistory.map((record, index) => (
                  <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-4 text-sm text-foreground font-medium">{record.date}</td>
                    <td className="py-4 px-4 text-sm text-foreground">{record.checkIn}</td>
                    <td className="py-4 px-4 text-sm text-foreground">{record.checkOut}</td>
                    <td className="py-4 px-4 text-sm text-foreground">{record.hours}</td>
                    <td className="py-4 px-4">{getStatusBadge(record.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Attendance;
