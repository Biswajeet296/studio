
import type { User, Exercise } from './types';
import { exercises as defaultExercises } from './data';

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
  let allExercises: Exercise[] = [];
  try {
    const fromStorage = localStorage.getItem('exercises');
    allExercises = fromStorage ? JSON.parse(fromStorage) : defaultExercises;
  } catch(e) {
      console.error("Could not parse exercises from localStorage, using defaults.", e);
      allExercises = defaultExercises;
  }

  const structureIndex = (day - 1) % planStructure.length;
  const dayStructure = planStructure[structureIndex];
  const intensity = getIntensityModifier(user);
  
  const progressFactor = 1 + (day / 30) * 0.5;

  let sets: number;
  if (day > 20) {
    sets = 4;
  } else if (day > 10) {
    sets = 3;
  } else {
    sets = 2;
  }

  if (dayStructure.focus === 'Rest') {
    return { day, focus: 'Rest Day', exercises: [] };
  }
  
  const targetExercises = Math.round(8 + ((day - 1) / 29) * (16 - 8));
  const workoutExercises: DailyExercise[] = [];
  const selectedNames = new Set<string>();

  let availableExercises = dayStructure.categories.flatMap(category => 
    allExercises.filter(ex => ex.category === category)
  );

  // Add a Cobra Stretch and Plank to most workouts for core and flexibility
  const cobraStretch = allExercises.find(ex => ex.name === 'Cobra Stretch');
  const plank = allExercises.find(ex => ex.name === 'Plank');

  if (cobraStretch && availableExercises.every(ex => ex.name !== 'Cobra Stretch')) availableExercises.push(cobraStretch);
  if (plank && availableExercises.every(ex => ex.name !== 'Plank')) availableExercises.push(plank);

  while(workoutExercises.length < targetExercises && availableExercises.length > 0) {
      const exerciseIndex = Math.floor(Math.random() * availableExercises.length);
      const exercise = availableExercises[exerciseIndex];
      
      if (exercise && !selectedNames.has(exercise.name)) {
        let dailyExercise: DailyExercise;
        if (exercise.type === 'timed') {
            const baseDuration = exercise.duration || 30;
            const newDuration = Math.round(baseDuration * intensity * progressFactor / 5) * 5;
            dailyExercise = { name: exercise.name, sets, duration: newDuration };
        } else {
             const repRange = exercise.reps ? exercise.reps.split('-').map(Number) : [8, 12];
             const baseReps = repRange.length > 1 ? repRange[0] : repRange[0] || 8;
             const newReps = Math.round(baseReps * intensity * progressFactor);
             dailyExercise = { name: exercise.name, sets, reps: `${newReps}-${newReps + 3}` };
        }
        workoutExercises.push(dailyExercise);
        selectedNames.add(exercise.name);
        availableExercises.splice(exerciseIndex, 1);
      } else {
        availableExercises.splice(exerciseIndex, 1);
      }
  }

  return {
    day,
    focus: dayStructure.focus,
    exercises: workoutExercises,
  };
}
