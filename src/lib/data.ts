import type { Exercise } from './types';

export const exercises: Exercise[] = [
  // Legs
  {
    name: 'Squats',
    description: 'A fundamental compound exercise that targets the thighs, hips, buttocks, quadriceps, and hamstrings.',
    instructions: [
      'Stand with feet a little wider than hip width, toes facing front.',
      'Drive your hips back—bending at the knees and ankles and pressing your knees slightly open.',
      'Sit into a squat position while still keeping your heels and toes on the ground, chest up and shoulders back.',
      'Strive to eventually reach parallel, meaning your hips are in line with your knees.',
      'Press into your heels and straighten your legs to return to a standing upright position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'squat exercise' },
    category: 'Legs',
  },
  {
    name: 'Lunges',
    description: 'A popular single-leg exercise that strengthens the legs, glutes, and core.',
    instructions: [
      'Start by standing up tall.',
      'Step forward with one foot until your leg reaches a 90-degree angle.',
      'Your rear knee should remain parallel to the ground and your front knee shouldn’t go beyond your toes.',
      'Lift your front lunging foot to return to the starting position.',
      'Repeat with the other leg.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'lunge fitness' },
    category: 'Legs',
  },
  {
    name: 'Calf Raises',
    description: 'An isolation exercise that targets the calf muscles (gastrocnemius and soleus).',
    instructions: [
      'Stand up straight, feet hip-width apart, with your toes pointing forward.',
      'Push through the balls of your feet, raising your heels until you are standing on your toes.',
      'Lower yourself back to the starting position.',
      'Hold onto a wall or chair for balance if needed.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'calf raise' },
    category: 'Legs',
  },

  // Abs
  {
    name: 'Crunches',
    description: 'A classic core exercise that primarily targets the rectus abdominis muscle.',
    instructions: [
      'Lie down on your back. Plant your feet on the floor, hip-width apart.',
      'Bend your knees and place your arms across your chest. Contract your abs and inhale.',
      'Exhale and lift your upper body, keeping your head and neck relaxed.',
      'Inhale and return to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'ab crunches' },
    category: 'Abs',
  },
  {
    name: 'Plank',
    description: 'An isometric core strength exercise that involves maintaining a position similar to a push-up for the maximum possible time.',
    instructions: [
      'Get into a pushup position, with your elbows bent at 90 degrees and your forearms flat on the floor.',
      'Your body should form a straight line from your head to your feet.',
      'Engage your core and hold the position for as long as you can.',
      'Don\'t let your hips sag or your butt rise.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'plank exercise' },
    category: 'Abs',
  },
  {
    name: 'Leg Raises',
    description: 'A strength training exercise which targets the iliopsoas and rectus abdominis.',
    instructions: [
      'Lie on your back, legs straight and together.',
      'Keep your legs straight and lift them all the way up to the ceiling until your butt comes off the floor.',
      'Slowly lower your legs back down till they’re just above the floor. Hold for a moment.',
      'Raise your legs back up. Repeat.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'leg raises' },
    category: 'Abs',
  },

  // Biceps
  {
    name: 'Dumbbell Curls',
    description: 'A classic weight-training exercise for strengthening the biceps.',
    instructions: [
      'Stand or sit holding a dumbbell in each hand with an underhand grip.',
      'Curl the dumbbells up to your shoulders, squeezing your biceps.',
      'Keep your elbows close to your body.',
      'Slowly lower the dumbbells back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'dumbbell curl' },
    category: 'Biceps',
  },
  {
    name: 'Hammer Curls',
    description: 'A variation of the bicep curl that also works the brachialis and brachioradialis muscles.',
    instructions: [
      'Stand or sit holding a dumbbell in each hand with a neutral grip (palms facing each other).',
      'Curl the dumbbells up to your shoulders, keeping your palms facing each other.',
      'Squeeze your biceps at the top.',
      'Slowly lower the dumbbells back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'hammer curl' },
    category: 'Biceps',
  },

  // Triceps
  {
    name: 'Tricep Dips',
    description: 'A bodyweight exercise that builds strength in the triceps, chest, and shoulders.',
    instructions: [
      'Position your hands shoulder-width apart on a secured bench or stable chair.',
      'Slide your butt off the front of the bench with your legs extended out in front of you.',
      'Straighten your arms, keeping a little bend in your elbows to keep tension on your triceps and off your elbow joints.',
      'Slowly bend your elbows to lower your body toward the floor until your elbows are at about a 90-degree angle.',
      'Once you reach the bottom of the movement, press down into the bench to straighten your elbows, returning to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'tricep dips' },
    category: 'Triceps',
  },
  {
    name: 'Overhead Tricep Extensions',
    description: 'An isolation exercise that targets all three heads of the triceps.',
    instructions: [
      'Sit on a bench with back support and grasp one dumbbell with both hands.',
      'Extend your arms over your head, holding the dumbbell vertically.',
      'Slowly lower the dumbbell behind your head by bending your elbows.',
      'Extend your arms to raise the dumbbell back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'tricep extension' },
    category: 'Triceps',
  },

  // Back
  {
    name: 'Pull-Ups',
    description: 'A challenging upper-body exercise that targets the latissimus dorsi (lats) and biceps.',
    instructions: [
      'Grab the pull-up bar with your palms facing away from you and your hands shoulder-width apart.',
      'Hang from the bar with your arms fully extended.',
      'Pull your body up until your chin is over the bar.',
      'Squeeze your back muscles at the top.',
      'Slowly lower your body back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'pull up' },
    category: 'Back',
  },
  {
    name: 'Dumbbell Rows',
    description: 'A compound exercise that works the muscles of the back, particularly the lats, as well as the biceps and shoulders.',
    instructions: [
      'Place one knee and one hand on a flat bench, keeping your back flat.',
      'Hold a dumbbell in the opposite hand with your arm extended.',
      'Pull the dumbbell up to your chest, squeezing your back muscles.',
      'Keep your elbow close to your body.',
      'Slowly lower the dumbbell back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'dumbbell row' },
    category: 'Back',
  },

  // Shoulders
  {
    name: 'Shoulder Press',
    description: 'A fundamental exercise for building strength and size in the shoulder muscles.',
    instructions: [
      'Sit or stand with a dumbbell in each hand at shoulder height, palms facing forward.',
      'Press the dumbbells overhead until your arms are fully extended.',
      'Don\'t lock your elbows at the top.',
      'Slowly lower the dumbbells back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'shoulder press' },
    category: 'Shoulders',
  },
  {
    name: 'Lateral Raises',
    description: 'An isolation exercise that targets the medial head of the deltoid muscle.',
    instructions: [
      'Stand with a dumbbell in each hand at your sides, palms facing in.',
      'Raise the dumbbells out to your sides until they are at shoulder height.',
      'Keep a slight bend in your elbows.',
      'Slowly lower the dumbbells back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'lateral raise' },
    category: 'Shoulders',
  },

  // Chest
  {
    name: 'Push-Ups',
    description: 'A classic bodyweight exercise that works the chest, shoulders, and triceps.',
    instructions: [
      'Get into a high plank position with your hands slightly wider than your shoulders.',
      'Your body should form a straight line from your head to your heels.',
      'Lower your body until your chest nearly touches the floor.',
      'Push yourself back up to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'push up' },
    category: 'Chest',
  },
  {
    name: 'Dumbbell Bench Press',
    description: 'A compound exercise that targets the pectoral muscles, as well as the deltoids and triceps.',
    instructions: [
      'Lie on a flat bench with a dumbbell in each hand.',
      'Hold the dumbbells at chest level with your palms facing forward.',
      'Press the dumbbells up until your arms are fully extended.',
      'Squeeze your chest muscles at the top.',
      'Slowly lower the dumbbells back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'bench press' },
    category: 'Chest',
  },
];
