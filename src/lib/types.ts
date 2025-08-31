

export type Exercise = {
  name: string;
  description: string;
  instructions: string[];
  media: {
    url:string;
    type: 'image' | 'video';
    aiHint: string;
  };
  category: string;
  type: 'timed' | 'reps';
  duration?: number; // for timed exercises (in seconds)
  reps?: string; // for rep-based exercises (e.g., "12-15")
};

export type WorkoutCategory = {
  name: string;
  slug: string;
  icon: React.ElementType;
};

export type User = {
  email: string;
  isAdmin: boolean;
  name?: string;
  age?: number;
  weight?: number;
  height?: number;
  gender?: 'boy' | 'girl';
  plan: 'free' | 'premium';
  equipment: string[];
  avatarUrl?: string;
  streak?: number;
  lastLogin?: string; // YYYY-MM-DD
  createdAt?: string; // ISO 8601 date string
  planStartDate?: string; // ISO 8601 date string
};
