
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
    media: { url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', type: 'video', aiHint: 'squat exercise' },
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
  {
    name: 'Glute Bridges',
    description: 'An excellent exercise for targeting the glutes and hamstrings, helping to improve hip stability.',
    instructions: [
      'Lie on your back with your knees bent and feet flat on the floor, hip-width apart.',
      'Place your arms by your sides with your palms down.',
      'Lift your hips off the floor until your body forms a straight line from your shoulders to your knees.',
      'Squeeze your glutes at the top and hold for a moment.',
      'Slowly lower your hips back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'glute bridge' },
    category: 'Legs',
  },
  {
    name: 'Goblet Squats',
    description: 'A squat variation that uses a single dumbbell or kettlebell held at chest level, which helps maintain an upright torso.',
    instructions: [
      'Stand with your feet slightly wider than shoulder-width apart, with your toes pointed slightly out.',
      'Hold one dumbbell vertically against your chest, with both hands cupping the top of the dumbbell.',
      'Keeping your back straight and chest up, lower into a squat until your elbows touch your knees.',
      'Push through your heels to return to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'goblet squat' },
    category: 'Legs',
  },
    {
    name: 'Jumping Jacks',
    description: 'A full-body exercise that you can do anywhere. It’s a great cardio workout.',
    instructions: [
      'Stand upright with your legs together, arms at your sides.',
      'Bend your knees slightly, and jump into the air.',
      'As you jump, spread your legs to be about shoulder-width apart. Stretch your arms out and over your head.',
      'Jump back to starting position.',
    ],
    media: { url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', type: 'video', aiHint: 'jumping jacks' },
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
  {
    name: 'Russian Twists',
    description: 'A core exercise that strengthens the obliques, rectus abdominis, and lower back.',
    instructions: [
      'Sit on the floor with your knees bent and feet slightly off the ground.',
      'Lean back so your torso is at a 45-degree angle.',
      'Clasp your hands together and twist your torso from side to side.',
      'Move in a controlled manner. For an added challenge, hold a weight.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'russian twist' },
    category: 'Abs',
  },
  {
    name: 'Bicycle Crunches',
    description: 'A dynamic core exercise that works the rectus abdominis and the obliques simultaneously.',
    instructions: [
      'Lie flat on the floor with your lower back pressed to the ground.',
      'Put your hands behind your head, then bring your knees in towards your chest and lift your shoulder blades off the ground.',
      'Straighten your right leg out to a 45-degree angle while turning your upper body to the left, bringing your right elbow towards the left knee.',
      'Switch sides, bringing the left elbow towards the right knee.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'bicycle crunch' },
    category: 'Abs',
  },
  {
    name: 'Mountain Climbers',
    description: 'A high-intensity exercise that works your abs, shoulders, and legs.',
    instructions: [
        'Start in a plank position.',
        'Bring your right knee towards your chest, then return it.',
        'Bring your left knee towards your chest, then return it.',
        'Continue alternating legs as if you are running in place.',
    ],
    media: { url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', type: 'video', aiHint: 'mountain climbers' },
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
  {
    name: 'Chin-Ups',
    description: 'A challenging bodyweight exercise that strongly engages the biceps and latissimus dorsi.',
    instructions: [
      'Grab the pull-up bar with your palms facing towards you (supinated grip), about shoulder-width apart.',
      'Hang with your arms fully extended.',
      'Pull your body up until your chin is above the bar, focusing on using your biceps.',
      'Slowly lower your body back down to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'chin up' },
    category: 'Biceps',
  },
  {
    name: 'Concentration Curls',
    description: 'An isolation exercise that allows for a strong peak contraction of the bicep.',
    instructions: [
      'Sit on a bench and lean forward, placing your elbow against your inner thigh.',
      'Hold a dumbbell with an underhand grip and let it hang down.',
      'Curl the weight up towards your shoulder, squeezing your bicep hard at the top.',
      'Slowly lower the dumbbell back down.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'concentration curl' },
    category: 'Biceps',
  },
    {
    name: 'Resistance Band Curls',
    description: 'A great alternative to dumbbells that provides constant tension on the muscle.',
    instructions: [
      'Stand on the middle of a resistance band.',
      'Hold the handles with an underhand grip.',
      'Curl your hands up towards your shoulders, keeping your elbows stationary.',
      'Slowly return to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'band curl' },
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
  {
    name: 'Diamond Push-Ups',
    description: 'A push-up variation that places more emphasis on the triceps by positioning the hands close together.',
    instructions: [
      'Get into a high plank position, but place your hands together under your chest, forming a diamond shape with your thumbs and index fingers.',
      'Lower your body towards the floor, keeping your elbows close to your body.',
      'Push back up to the starting position, focusing on contracting your triceps.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'diamond pushup' },
    category: 'Triceps',
  },
  {
    name: 'Tricep Kickbacks',
    description: 'An isolation exercise that targets the triceps, best performed with lighter weights to ensure proper form.',
    instructions: [
      'Place one knee and hand on a bench, holding a dumbbell in the opposite hand.',
      'Keep your back flat and your upper arm parallel to the floor.',
      'Extend your arm straight back, contracting your tricep.',
      'Slowly return to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'tricep kickback' },
    category: 'Triceps',
  },
  {
    name: 'Band Pushdowns',
    description: 'A resistance band exercise that effectively isolates the triceps muscles.',
    instructions: [
        'Secure a resistance band to a high anchor point.',
        'Grip the band with both hands and pull down until your arms are fully extended.',
        'Keep your elbows close to your body.',
        'Slowly return to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'band pushdown' },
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
  {
    name: 'Superman',
    description: 'A bodyweight exercise that strengthens the lower back, glutes, and hamstrings.',
    instructions: [
      'Lie face down on the floor with your arms and legs extended.',
      'Simultaneously lift your arms, chest, and legs off the floor.',
      'Keep your neck in a neutral position by looking at the floor.',
      'Hold the position for a few seconds, then slowly lower back down.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'superman exercise' },
    category: 'Back',
  },
  {
    name: 'Bent-Over Dumbbell Rows',
    description: 'A compound exercise that targets the major muscles of the back with both arms working simultaneously.',
    instructions: [
      'Hold a dumbbell in each hand with a neutral or overhand grip.',
      'Hinge at your hips until your torso is nearly parallel to the floor.',
      'Row the dumbbells up towards your ribcage, squeezing your shoulder blades together.',
      'Lower the weights in a controlled manner.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'bent over row' },
    category: 'Back',
  },
    {
    name: 'Good Mornings',
    description: 'A great exercise for strengthening the lower back, hamstrings, and glutes.',
    instructions: [
      'Stand with your feet shoulder-width apart and a light dumbbell or just your hands behind your head.',
      'Keeping your back straight, hinge at your hips and lower your torso until it’s parallel to the floor.',
      'Return to the starting position by engaging your glutes and hamstrings.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'good morning' },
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
  {
    name: 'Front Raises',
    description: 'An isolation exercise that targets the anterior head of the deltoid.',
    instructions: [
      'Stand holding a dumbbell in each hand with an overhand grip, in front of your thighs.',
      'Raise one dumbbell to the front until it is at shoulder height.',
      'Keep your arm straight but not locked.',
      'Slowly lower the dumbbell and repeat with the other arm.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'front raise' },
    category: 'Shoulders',
  },
  {
    name: 'Upright Rows',
    description: 'A compound exercise that targets both the shoulders (deltoids) and the upper back (traps).',
    instructions: [
      'Stand holding a dumbbell in each hand with an overhand grip, hands slightly less than shoulder-width apart.',
      'Lift the dumbbells straight up towards your chin, leading with your elbows.',
      'Keep the weights close to your body.',
      'Lower the dumbbells slowly back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'upright row' },
    category: 'Shoulders',
  },
  {
    name: 'Pike Push-Ups',
    description: 'A bodyweight exercise that puts more emphasis on the shoulders than a regular push-up.',
    instructions: [
        'Get into a downward dog position with your hands and feet on the floor and your hips high.',
        'Lower the top of your head towards the floor by bending your elbows.',
        'Push back up to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'pike pushup' },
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
  {
    name: 'Incline Dumbbell Press',
    description: 'This variation of the bench press emphasizes the upper part of the chest.',
    instructions: [
      'Lie on a bench set to a 30-45 degree incline, with a dumbbell in each hand.',
      'Hold the dumbbells at chest level, palms facing forward.',
      'Press the dumbbells upwards until your arms are fully extended.',
      'Slowly lower the weights back to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'incline press' },
    category: 'Chest',
  },
  {
    name: 'Decline Push-Ups',
    description: 'A challenging push-up variation that targets the lower chest and shoulders.',
    instructions: [
      'Place your feet on an elevated surface, like a bench or box.',
      'Position your hands on the floor, slightly wider than shoulder-width.',
      'Lower your body until your chest is close to the floor.',
      'Push back up to the starting position.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'decline pushup' },
    category: 'Chest',
  },
  {
    name: 'Dumbbell Flyes',
    description: 'An isolation exercise that targets the pectoral muscles, stretching them under tension.',
    instructions: [
      'Lie on a flat bench with a dumbbell in each hand, palms facing each other.',
      'Extend your arms above your chest with a slight bend in your elbows.',
      'Lower the dumbbells out to your sides in a wide arc.',
      'Return to the starting position by squeezing your chest muscles.',
    ],
    media: { url: 'https://picsum.photos/600/400', type: 'image', aiHint: 'dumbbell flye' },
    category: 'Chest',
  },
];

    