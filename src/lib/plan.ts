
import type { User, Exercise } from './types';
import { exercises as allExercises } from './data';

export type DailyExercise = {
  name: string;
  sets: number;
  reps?: string;
  duration?: number;
};

export type DailyWorkout = {
  day: number;
  focus: string;
  exercises: DailyExercise[];
};

const planStructure: { focus: string; categories: string[] }[] = [
  // Week 1
  { focus: 'Full Body', categories: ['Legs', 'Chest', 'Back'] },
  { focus: 'Full Body', categories: ['Shoulders', 'Biceps', 'Triceps'] },
  { focus: 'Full Body Strength', categories: ['Legs', 'Chest', 'Abs'] },
  { focus: 'Rest', categories: [] },
  { focus: 'Full Body', categories: ['Back', 'Shoulders', 'Legs'] },
  { focus: 'Core & Arms', categories: ['Abs', 'Biceps', 'Triceps'] },
  { focus: 'Rest', categories: [] },
  // Week 2
  { focus: 'Legs & Shoulders', categories: ['Legs', 'Shoulders'] },
  { focus: 'Chest & Triceps', categories: ['Chest', 'Triceps'] },
  { focus: 'Back & Biceps', categories: ['Back', 'Biceps'] },
  { focus: 'Rest', categories: [] },
  { focus: 'Full Body HIIT', categories: ['Legs', 'Abs', 'Shoulders'] },
  { focus: 'Active Recovery', categories: ['Abs'] },
  { focus: 'Rest', categories: [] },
  // Week 3
  { focus: 'Strength Upper', categories: ['Chest', 'Back', 'Shoulders'] },
  { focus: 'Strength Lower', categories: ['Legs', 'Abs'] },
  { focus: 'Arms Focus', categories: ['Biceps', 'Triceps'] },
  { focus: 'Rest', categories: [] },
  { focus: 'Full Body Power', categories: ['Legs', 'Chest', 'Shoulders'] },
  { focus: 'Core Strength', categories: ['Abs'] },
  { focus: 'Rest', categories: [] },
  // Week 4 & beyond
  { focus: 'Legs & Core', categories: ['Legs', 'Abs'] },
  { focus: 'Push Day', categories: ['Chest', 'Shoulders', 'Triceps'] },
  { focus: 'Pull Day', categories: ['Back', 'Biceps'] },
  { focus: 'Rest', categories: [] },
  { focus: 'Full Body Endurance', categories: ['Legs', 'Chest', 'Back', 'Shoulders'] },
  { focus: 'Arms & Abs', categories: ['Biceps', 'Triceps', 'Abs'] },
  { focus: 'Rest', categories: [] },
  { focus: 'Challenge Day', categories: ['Legs', 'Chest', 'Back', 'Shoulders', 'Abs'] },
  { focus: 'Final Rest', categories: [] },
];

function getIntensityModifier(user: User): number {
  let modifier = 1.0;
  if (user.age && user.age > 40) modifier -= 0.1;
  if (user.age && user.age < 25) modifier += 0.1;
  if (user.weight && user.weight > 90) modifier -= 0.1; // Heavier might mean less fit
  if (user.weight && user.weight < 60) modifier += 0.05;
  return Math.max(0.7, Math.min(1.3, modifier));
}

export function generatePlanForDay(day: number, user: User): DailyWorkout {
  const structureIndex = (day - 1) % planStructure.length;
  const dayStructure = planStructure[structureIndex];
  const intensity = getIntensityModifier(user);
  
  // Progressive overload factor
  const progressFactor = 1 + (day / 30) * 0.5; // Up to 50% harder by day 30

  // Determine sets based on day
  let sets = 2;
  if (day > 20) {
    sets = 4;
  } else if (day > 10) {
    sets = 3;
  }

  if (dayStructure.focus === 'Rest') {
    return { day, focus: 'Rest Day', exercises: [] };
  }

  const workoutExercises: DailyExercise[] = [];
  const selectedNames = new Set<string>();

  dayStructure.categories.forEach(category => {
    const categoryExercises = allExercises.filter(ex => ex.category === category);
    // Select 2-3 exercises from each category for variety
    const numToSelect = category.toLowerCase() === 'abs' ? 1 : 2;
    for (let i = 0; i < numToSelect; i++) {
        const exercise = categoryExercises[Math.floor(Math.random() * categoryExercises.length)];
        if (exercise && !selectedNames.has(exercise.name)) {
            let dailyExercise: DailyExercise;
            if (exercise.type === 'timed') {
                const baseDuration = exercise.duration || 30;
                const newDuration = Math.round(baseDuration * intensity * progressFactor / 5) * 5; // Round to nearest 5s
                dailyExercise = { name: exercise.name, sets, duration: newDuration };
            } else {
                 const repRange = exercise.reps ? exercise.reps.split('-').map(Number) : [8, 12];
                 const baseReps = repRange.length > 1 ? repRange[0] : repRange[0] || 8;
                 const newReps = Math.round(baseReps * intensity * progressFactor);
                 dailyExercise = { name: exercise.name, sets, reps: `${newReps}-${newReps + 3}` };
            }
            workoutExercises.push(dailyExercise);
            selectedNames.add(exercise.name);
        }
    }
  });

  // Add progressive Plank and Cobra Stretch
  const baseHoldTime = 30; // 30 seconds
  // Increase by 5 seconds each day, but slower in the first week.
  const timeIncrease = Math.floor((day - 1) * 5); 
  const progressiveHoldTime = Math.min(baseHoldTime + timeIncrease, 180); // Cap at 3 minutes (180s)

  if (!selectedNames.has('Plank')) {
    workoutExercises.push({
      name: 'Plank',
      sets: 1, // Special case for a single long hold
      duration: progressiveHoldTime,
    });
    selectedNames.add('Plank');
  }

  if (!selectedNames.has('Cobra Stretch')) {
    workoutExercises.push({
      name: 'Cobra Stretch',
      sets: 1, // Special case for a single long hold
      duration: progressiveHoldTime,
    });
    selectedNames.add('Cobra Stretch');
  }

  return {
    day,
    focus: dayStructure.focus,
    exercises: workoutExercises,
  };
}
