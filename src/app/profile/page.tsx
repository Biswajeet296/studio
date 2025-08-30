
"use client";

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserSession } from '@/hooks/use-user-session';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { format, subDays, startOfWeek } from 'date-fns';
import { Loader2, User, Mail, Calendar, Weight, Ruler, BarChart2, CheckCircle, Dumbbell } from 'lucide-react';
import Link from 'next/link';

type WeeklyProgress = {
  [date: string]: number;
};

export default function ProfilePage() {
  const { user, loading } = useUserSession();
  const router = useRouter();
  const [completedExercisesCount, setCompletedExercisesCount] = useState(0);
  const [weeklyProgress, setWeeklyProgress] = useState<WeeklyProgress>({});

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

   useEffect(() => {
    if (user) {
       try {
        const storedCompleted = localStorage.getItem("completedExercises");
        if (storedCompleted) {
            setCompletedExercisesCount(JSON.parse(storedCompleted).length);
        }
        const storedProgress = localStorage.getItem("weeklyProgress");
        if (storedProgress) {
            setWeeklyProgress(JSON.parse(storedProgress));
        }
        } catch (error) {
            console.error("Failed to parse from localStorage", error);
        }
    }
  }, [user]);

  const chartData = useMemo(() => {
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 }); // Monday
    return Array.from({ length: 7 }).map((_, i) => {
        const day = subDays(weekStart, -i);
        const dateKey = format(day, 'yyyy-MM-dd');
        return {
            name: format(day, 'EEE'),
            total: weeklyProgress[dateKey] || 0,
        };
    });
  }, [weeklyProgress]);

  const activeDays = useMemo(() => {
      return Object.values(weeklyProgress).filter(count => count > 0).length;
  }, [weeklyProgress]);


  if (loading || !user) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-center gap-6">
           <Avatar className="h-24 w-24">
              <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${user.email}`} alt={user.name || user.email} />
              <AvatarFallback>{user.name?.charAt(0) || user.email.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left">
              <CardTitle className="font-headline text-3xl">{user.name || 'User'}</CardTitle>
              <CardDescription className="flex items-center gap-2 mt-1">
                <Mail className="w-4 h-4 text-muted-foreground" /> {user.email}
              </CardDescription>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-2 text-sm text-muted-foreground mt-2">
                    {user.age && <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {user.age} years old</div>}
                    {user.weight && <div className="flex items-center gap-1"><Weight className="w-4 h-4" /> {user.weight} kg</div>}
                    {user.height && <div className="flex items-center gap-1"><Ruler className="w-4 h-4" /> {user.height} cm</div>}
                </div>
            </div>
        </CardHeader>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-3">
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Workouts Completed</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{completedExercisesCount}</div>
                <p className="text-xs text-muted-foreground">Total exercises logged</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Days This Week</CardTitle>
                <BarChart2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{activeDays}</div>
                <p className="text-xs text-muted-foreground">Days with logged activity</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Plan</CardTitle>
                <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold capitalize">{user.plan}</div>
                <p className="text-xs text-muted-foreground">Your current subscription</p>
            </CardContent>
         </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Weekly Activity</CardTitle>
          <CardDescription>A summary of exercises you've completed this week.</CardDescription>
        </CardHeader>
        <CardContent>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        borderColor: "hsl(var(--border))"
                      }}
                    />
                    <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </CardContent>
      </Card>
      
      <Card>
          <CardHeader>
              <CardTitle className="font-headline">Actions</CardTitle>
              <CardDescription>Ready to take the next step in your fitness journey?</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="w-full sm:w-auto">
                  <Link href="/workouts"><Dumbbell className="mr-2 h-4 w-4" />Start a Workout</Link>
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                  <Link href="/progress"><BarChart2 className="mr-2 h-4 w-4" />View Full Progress</Link>
              </Button>
          </CardContent>
      </Card>

    </div>
  );
}
