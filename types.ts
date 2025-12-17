
export interface Ingredient {
  id: string;
  name: string;
  unit: string; // e.g., 'kg', 'l', 'un', 'g'
  price: number;
  packageSize: number; // Amount in the package for the price
  currentStock: number; // Current amount available in inventory
  updatedAt: string;
}

export interface RecipeIngredient {
  ingredientId: string;
  quantity: number; // Amount used in recipe
  calculatedCost: number; // Derived from Ingredient price/packageSize
}

export interface OtherCost {
  id: string;
  name: string;
  cost: number;
}

export interface Recipe {
  id: string;
  name: string;
  yield: number; // Number of servings/units
  yieldUnit: string; // e.g. 'fatias', 'unidades', 'bolos'
  prepTimeMinutes: number;
  ingredients: RecipeIngredient[];
  otherCosts?: OtherCost[]; // Packaging, labor, utilities
  shelfLifeDays?: number; // Expiry in days
  totalCost: number;
  costPerUnit: number;
  targetMarginPercent: number;
  suggestedPrice: number;
  actualPrice: number; // What the user decides to sell for
  imageUrl?: string;
  notes?: string;
  marketingDescription?: string; // New field for menu generation
  lastUpdated: string;
}

export interface ShoppingItem {
  id?: string;
  name: string;
  totalQuantity: number;
  unit: string;
  estimatedCost: number;
  checked?: boolean;
}

export interface UserSettings {
  businessName: string;
  ownerName: string;
  phoneNumber: string; // For WhatsApp integration
  logoUrl?: string; // Optional URL for logo
  monthlyGoal: number;
}

export interface Sale {
  id: string;
  recipeId: string;
  recipeName: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  estimatedProfit: number;
  date: string;
}

export enum AppRoute {
  DASHBOARD = 'dashboard',
  RECIPES = 'recipes',
  INGREDIENTS = 'ingredients',
  PRODUCTION = 'production',
  SHOPPING_LIST = 'shopping_list',
  SETTINGS = 'settings'
}

export type Currency = 'BRL' | 'AOA' | 'MZN';

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  BRL: 'R$',
  AOA: 'Kz',
  MZN: 'MT'
};