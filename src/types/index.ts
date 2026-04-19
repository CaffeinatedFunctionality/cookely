export interface Recipe {
  id?: string;
  title: string;
  description: string;
  ingredients: string[]; // Array of ingredient strings
  instructions: string[]; // Array of instruction steps
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[]; // e.g., ['vegetarian', 'quick', 'dinner']
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string; // Owner of the recipe
  isFavorite: boolean;
  isOfflineAvailable: boolean; // For offline-first capability
}

export interface MealPlan {
  id?: string;
  title: string;
  startDate: Date; // Start of the week
  endDate: Date; // End of the week
  meals: {
    date: Date; // Specific date
    mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    recipeId: string;
    notes?: string;
  }[];
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface GroceryList {
  id?: string;
  title: string;
  items: {
    name: string;
    quantity: string;
    unit: string; // e.g., 'cups', 'pieces', 'grams'
    checked: boolean;
    category?: string; // e.g., 'produce', 'dairy', 'meat'
  }[];
  userId: string;
  sourceMealPlanId?: string; // If generated from a meal plan
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  emailVerified: boolean;
  subscriptionStatus?: 'free' | 'pro';
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
}