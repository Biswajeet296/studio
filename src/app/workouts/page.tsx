
"use client";

import { useState, useEffect } from "react";
import { exercises as defaultExercises } from "@/lib/data";
import { ExerciseCard } from "@/components/workouts/ExerciseCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ChevronRight } from "lucide-react";
import type { Exercise } from "@/lib/types";

export default function WorkoutsPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    let loadedExercises: Exercise[] = [];
    try {
      const fromStorage = localStorage.getItem('exercises');
      loadedExercises = fromStorage ? JSON.parse(fromStorage) : defaultExercises;
    } catch (e) {
      console.error("Could not parse exercises from localStorage, using defaults.", e);
      loadedExercises = defaultExercises;
    }
    setExercises(loadedExercises);
  }, []);

  const categories = [
    ...Array.from(new Set(exercises.map((e) => e.category))),
  ];

  const filteredExercises = exercises.filter((exercise) => {
    return exercise.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
  });
  
  const exercisesByCategory = categories.reduce((acc, category) => {
    acc[category] = filteredExercises.filter(ex => ex.category === category);
    return acc;
  }, {} as Record<string, typeof exercises>);

  const handleViewAll = (category: string) => {
      setExpandedCategory(current => current === category ? null : category);
  }

  return (
    <div className="container mx-auto">
      <div className="mb-8 space-y-4">
        <h1 className="font-headline text-4xl">Workouts</h1>
        <p className="text-muted-foreground">
            Find the perfect routine. Click on any exercise to start your workout.
        </p>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search exercises..."
            className="w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {searchTerm ? (
         <>
          {filteredExercises.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExercises.map((exercise) => (
                <ExerciseCard key={exercise.name} exercise={exercise} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">No exercises found. Try a different search.</p>
            </div>
          )}
         </>
      ) : (
        <div className="space-y-12">
            {categories.map(category => {
                const categoryExercises = exercisesByCategory[category];
                if (categoryExercises.length === 0) return null;
                
                const isExpanded = expandedCategory === category;
                const displayCount = isExpanded ? categoryExercises.length : 3;
                const hasMore = categoryExercises.length > 3;

                return (
                    <div key={category}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-headline text-3xl">{category}</h2>
                            {hasMore && (
                                <Button variant="link" onClick={() => handleViewAll(category)}>
                                    {isExpanded ? 'Show Less' : 'View All'} 
                                    <ChevronRight className={`w-4 h-4 ml-1 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                                </Button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {categoryExercises.slice(0, displayCount).map(exercise => (
                                <ExerciseCard key={exercise.name} exercise={exercise} />
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
      )}
    </div>
  );
}
