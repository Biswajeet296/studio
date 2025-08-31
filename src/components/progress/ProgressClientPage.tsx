"use client";

import { useState, useEffect, useMemo } from "react";
import { exercises } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { format, subDays, startOfWeek } from 'date-fns';

type WeeklyProgress = {
  [date: string]: number;
};

const categories = [...Array.from(new Set(exercises.map((e) => e.category)))];

export function ProgressClientPage() {
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [weeklyProgress, setWeeklyProgress] = useState<WeeklyProgress>({});

  useEffect(() => {
    try {
      const storedCompleted = localStorage.getItem("completedExercises");
      if (storedCompleted) {
        setCompletedExercises(JSON.parse(storedCompleted));
      }
      const storedProgress = localStorage.getItem("weeklyProgress");
      if (storedProgress) {
        setWeeklyProgress(JSON.parse(storedProgress));
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("completedExercises", JSON.stringify(completedExercises));
    } catch (error) {
      console.error("Failed to save to localStorage", error);
    }
  }, [completedExercises]);

  useEffect(() => {
     try {
      localStorage.setItem("weeklyProgress", JSON.stringify(weeklyProgress));
    } catch (error) {
      console.error("Failed to save to localStorage", error);
    }
  }, [weeklyProgress]);

  const handleCheckboxChange = (exerciseName: string, isChecked: boolean) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    setCompletedExercises((prev) => {
      const newCompleted = isChecked
        ? [...prev, exerciseName]
        : prev.filter((name) => name !== exerciseName);
      
      setWeeklyProgress(currentProgress => {
          const newWeeklyProgress = {...currentProgress};
          const currentCount = newWeeklyProgress[today] || 0;
          newWeeklyProgress[today] = isChecked ? currentCount + 1 : Math.max(0, currentCount - 1);
          return newWeeklyProgress;
      });

      return newCompleted;
    });
  };

  const progressPercentage = (completedExercises.length / exercises.length) * 100;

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

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-headline text-3xl mb-2">Overall Progress</h2>
        <p className="text-muted-foreground mb-4">You have completed {completedExercises.length} out of {exercises.length} exercises.</p>
        <Progress value={progressPercentage} className="w-full" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Weekly Activity</CardTitle>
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
      
      <div>
        <h2 className="font-headline text-3xl mb-4">Log Your Workout</h2>
        <p className="text-muted-foreground mb-4">
          Use the checkboxes below to manually mark exercises as complete.
        </p>
        <Accordion type="multiple" className="w-full space-y-2">
          {categories.map((category) => (
            <AccordionItem value={category} key={category}>
              <AccordionTrigger className="text-xl font-headline bg-card p-4 rounded-lg">{category}</AccordionTrigger>
              <AccordionContent className="p-4">
                <div className="space-y-4">
                  {exercises
                    .filter((e) => e.category === category)
                    .map((exercise) => (
                      <div key={exercise.name} className="flex items-center space-x-3 bg-card p-3 rounded-md border">
                        <Checkbox
                          id={exercise.name}
                          checked={completedExercises.includes(exercise.name)}
                          onCheckedChange={(checked) => handleCheckboxChange(exercise.name, !!checked)}
                        />
                        <label htmlFor={exercise.name} className="text-base font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          {exercise.name}
                        </label>
                      </div>
                    ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
