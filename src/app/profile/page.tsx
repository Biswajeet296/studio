
"use client";

import { useEffect, useMemo, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useUserSession } from '@/hooks/use-user-session';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { format, subDays, startOfWeek } from 'date-fns';
import { Loader2, User, Mail, Calendar, Weight, Ruler, BarChart2, CheckCircle, Dumbbell, Edit, Save, LogOut, Star, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

type WeeklyProgress = {
  [date: string]: number;
};

export default function ProfilePage() {
  const { user, loading, updateUserSession, logout } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();

  const [completedExercisesCount, setCompletedExercisesCount] = useState(0);
  const [weeklyProgress, setWeeklyProgress] = useState<WeeklyProgress>({});
  const [isEditing, setIsEditing] = useState(false);

  // Editable fields state
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    } else if (user) {
        setName(user.name || '');
        setAge(user.age?.toString() || '');
        setWeight(user.weight?.toString() || '');
        setHeight(user.height?.toString() || '');
        setAvatarPreview(user.avatarUrl || null);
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

   useEffect(() => {
    if (avatarFile) {
        const url = URL.createObjectURL(avatarFile);
        setAvatarPreview(url);
        return () => URL.revokeObjectURL(url);
    }
   }, [avatarFile]);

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
  
  const handleEditToggle = () => {
    if (isEditing) {
        // Reset fields if canceling
        setName(user?.name || '');
        setAge(user?.age?.toString() || '');
        setWeight(user?.weight?.toString() || '');
        setHeight(user?.height?.toString() || '');
        setAvatarFile(null);
        setAvatarPreview(user?.avatarUrl || null);
    }
    setIsEditing(!isEditing);
  };

  const handleSaveChanges = () => {
    if (!user) return;
    const parsedAge = age ? parseInt(age, 10) : undefined;
    const parsedWeight = weight ? parseInt(weight, 10) : undefined;
    const parsedHeight = height ? parseInt(height, 10) : undefined;

    updateUserSession({
        name,
        age: parsedAge,
        weight: parsedWeight,
        height: parsedHeight,
        avatarUrl: avatarPreview || undefined
    });
    toast({ title: "Profile Updated", description: "Your changes have been saved successfully." });
    setIsEditing(false);
  };
  
  const handleAvatarClick = () => {
      fileInputRef.current?.click();
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files[0]) {
          setAvatarFile(event.target.files[0]);
      }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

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
           <div className="relative">
             <Avatar className="h-24 w-24 cursor-pointer" onClick={isEditing ? handleAvatarClick : undefined}>
                <AvatarImage src={avatarPreview || `https://api.dicebear.com/8.x/lorelei/svg?seed=${user.email}`} alt={user.name || user.email} />
                <AvatarFallback>{user.name?.charAt(0) || user.email.charAt(0)}</AvatarFallback>
              </Avatar>
              {isEditing && (
                  <div className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-1.5 cursor-pointer hover:bg-primary/90">
                      <Edit className="w-4 h-4" onClick={handleAvatarClick}/>
                  </div>
              )}
              <Input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
           </div>
            <div className="text-center sm:text-left flex-grow">
              {isEditing ? (
                  <Input value={name} onChange={e => setName(e.target.value)} placeholder="Your Name" className="text-3xl font-bold font-headline mb-2"/>
              ) : (
                <CardTitle className="font-headline text-3xl">{user.name || 'User'}</CardTitle>
              )}
                <div className="flex flex-col sm:flex-row gap-x-4 gap-y-2 text-muted-foreground mt-1">
                    <CardDescription className="flex items-center justify-center sm:justify-start gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" /> {user.email}
                    </CardDescription>
                    <CardDescription className="flex items-center justify-center sm:justify-start gap-2 capitalize">
                        <Star className="w-4 h-4 text-muted-foreground" /> 
                        {user.plan} Plan
                    </CardDescription>
                </div>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-2 text-sm text-muted-foreground mt-4">
                    {isEditing ? (
                        <>
                            <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /><Input className="w-20 h-8" type="number" placeholder="Age" value={age} onChange={e => setAge(e.target.value)} /></div>
                            <div className="flex items-center gap-1"><Weight className="w-4 h-4" /><Input className="w-20 h-8" type="number" placeholder="kg" value={weight} onChange={e => setWeight(e.target.value)} /></div>
                            <div className="flex items-center gap-1"><Ruler className="w-4 h-4" /><Input className="w-20 h-8" type="number" placeholder="cm" value={height} onChange={e => setHeight(e.target.value)} /></div>
                        </>
                    ) : (
                        <>
                            {user.age && <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {user.age} years old</div>}
                            {user.weight && <div className="flex items-center gap-1"><Weight className="w-4 h-4" /> {user.weight} kg</div>}
                            {user.height && <div className="flex items-center gap-1"><Ruler className="w-4 h-4" /> {user.height} cm</div>}
                        </>
                    )}
                </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
                {isEditing ? (
                    <>
                        <Button onClick={handleSaveChanges} className="w-full sm:w-auto">
                            <Save className="mr-2 h-4 w-4"/> Save
                        </Button>
                        <Button variant="outline" onClick={handleEditToggle} className="w-full sm:w-auto">
                            Cancel
                        </Button>
                    </>
                ) : (
                    <Button variant="default" onClick={handleEditToggle} className="w-full sm:w-auto">
                        <Edit className="mr-2 h-4 w-4"/> Edit Profile
                    </Button>
                )}
                 {user.plan === 'premium' ? (
                     <Button asChild variant="outline" className="w-full sm:w-auto"><Link href="/subscription"><Sparkles className="mr-2 h-4 w-4" />Manage Subscription</Link></Button>
                 ) : (
                     <Button asChild className="w-full sm:w-auto"><Link href="/premium"><Star className="mr-2 h-4 w-4" />Upgrade Plan</Link></Button>
                 )}
            </div>
        </CardHeader>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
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
              <Button variant="destructive" onClick={handleLogout} className="w-full sm:w-auto">
                  <LogOut className="mr-2 h-4 w-4" />Logout
              </Button>
          </CardContent>
      </Card>

    </div>
  );
}

    