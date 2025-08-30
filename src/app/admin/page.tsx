
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import type { Exercise, User } from "@/lib/types";
import { exercises as defaultExercises } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, PlusCircle, Loader2, ShieldAlert, Users, Activity, CheckCircle, Star } from "lucide-react";
import { EditExerciseDialog } from "@/components/admin/EditExerciseDialog";
import { useToast } from "@/hooks/use-toast";

// Mock data for active users - replace with actual data fetching later
const mockStats = {
    activeUsers: 25,
};

export default function AdminPage() {
  const { user, isAdmin, loading } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  useEffect(() => {
    // This effect runs on the client when the component mounts or the user session changes.
    // It ensures we have the latest user data after login.
    if (isAdmin) {
        try {
            // Load exercises from localStorage or use defaults
            const storedExercises = localStorage.getItem('exercises');
            setExercises(storedExercises ? JSON.parse(storedExercises) : defaultExercises);

            // Load all users from localStorage
            const storedUsers = localStorage.getItem('homefit_users');
            setAllUsers(storedUsers ? JSON.parse(storedUsers) : []);

        } catch (error) {
            console.error("Failed to parse data from localStorage", error);
            setExercises(defaultExercises);
            setAllUsers([]);
            toast({ variant: "destructive", title: "Error", description: "Could not load app data." });
        }
    }
  }, [isAdmin, user, toast]); // Re-run when `user` changes to get latest data after login
  
  const handleEditClick = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setIsEditDialogOpen(true);
  };
  
  const handleSaveChanges = (updatedExercise: Exercise) => {
    setExercises(prev => {
        const newExercises = prev.map(ex => ex.name === updatedExercise.name ? updatedExercise : ex);
        try {
            localStorage.setItem('exercises', JSON.stringify(newExercises));
            toast({ title: "Success", description: "Exercise updated successfully." });
        } catch (error) {
            console.error("Failed to save exercises to localStorage", error);
            toast({ variant: "destructive", title: "Error", description: "Could not save changes." });
        }
        return newExercises;
    });
    setIsEditDialogOpen(false);
  };

  // Let the root layout handle the main loading spinner.
  if (loading) {
    return (
        <div className="flex justify-center items-center h-full">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
    );
  }

  // If loading is finished and user is not an admin, show access denied.
  if (!isAdmin) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
             <ShieldAlert className="w-16 h-16 text-destructive mb-4" />
            <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
            <p className="text-muted-foreground">You do not have permission to view this page.</p>
             <Button onClick={() => router.push('/')} className="mt-4">Go to Dashboard</Button>
        </div>
    )
  }

  // Render admin content if the user is an admin
  return (
    <>
    <div className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{allUsers.length}</div>
                    <p className="text-xs text-muted-foreground">Total registered users</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{mockStats.activeUsers}</div>
                    <p className="text-xs text-muted-foreground">Users active in the last 24 hours</p>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Customer Details</CardTitle>
                <CardDescription>View information about your registered users.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Subscription</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {allUsers.length > 0 ? (
                            allUsers.map((u) => (
                                <TableRow key={u.email}>
                                    <TableCell className="font-medium">{u.name || 'N/A'}</TableCell>
                                    <TableCell>{u.email}</TableCell>
                                    <TableCell>
                                        <Badge variant={u.plan === 'premium' ? 'default' : 'outline'} className={u.plan === 'premium' ? 'bg-green-500/20 text-green-700 border-green-500/50' : ''}>
                                            {u.plan === 'premium' ? <Star className="mr-2 h-4 w-4" /> : <CheckCircle className="mr-2 h-4 w-4"/>}
                                            {u.plan}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                           <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                                    No customer data found. New users will appear here after they sign up.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                <CardTitle className="font-headline text-3xl">Exercise Management</CardTitle>
                <CardDescription>Manage the exercises available in the app.</CardDescription>
                </div>
                <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Exercise
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Exercise Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {exercises.map((exercise) => (
                    <TableRow key={exercise.name}>
                        <TableCell className="font-medium">{exercise.name}</TableCell>
                        <TableCell>
                        <Badge variant="outline">{exercise.category}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="mr-2" onClick={() => handleEditClick(exercise)}>
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                        >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete</span>
                        </Button>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
    {selectedExercise && (
        <EditExerciseDialog
          isOpen={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          exercise={selectedExercise}
          onSave={handleSaveChanges}
        />
    )}
    </>
  );
}
