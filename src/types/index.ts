export interface User {
	id: string,
	email: string,
	createdAt: number;
	updatedAt: number;
}

export interface Category {
	id: string,
	userId: string;
	name: string;
	color: string;
	icon?: string;
	createdAt: number;
	updatedAt: number;
}

export enum FrequencyType {
	DAILY = 'daily',
	WEEKLY = 'weekly',
}

export interface Habit {
	id: string;
	userId: string;
	categoryId: string;
	name: string;
	description: string;
	targetCount: number;
	frequencyType: FrequencyType;
	reminderTime?: string;
	currentStreak: number;
	bestStreak: number;
	lastCompletionDate?: string;
	isActive: boolean;
	createdAt: number;
	updatedAt: number;
}

export interface Completion {
	id: string,
	habitId: string,
	date: string,
	count: number;
	isComplete: boolean,
	createdAt: number;
	updatedAt: number
}

export interface GraceDay {
	id: string,
	habitId: string;
	date: string,
	usedAt: number;
	createdAt: number
	updatedAt: number;
}

export interface HabitStats {
	totalCompletions: number;
	completionRate: number;
	currentStreak: number;
	bestStreak: number;
	lastCompleted: string | null;
	todayProgress: { current: number; target: number}
}

export interface CategoryStats {
  totalHabits: number;
  activeHabits: number;
  completionRate: number;
  averageStreak: number;
}

export interface HabitStore {
	categories: Category[],
	habits: Habit[];
	completions: Completion[]
	graceDays: GraceDay[]

	addCategory: (category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => void;
	updateCategory: (id: string, updates: Partial<Category>) => void;
	deleteCategory: (id: string) => void

	addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'updatedAt' | 'currentStreak' | 'bestStreak' | 'lastCompletionDate'>) => void;
	updateHabit: (id: string, updates: Partial<Habit>) => void;
	deleteHabit: (id: string) => void;

	incrementHabit: (habitId: string, date: string) => void
	decrementHabit: (habitId: string, date: string) => void
	getCompletion: (habitId: string, date: string) => Completion | undefined

	useGraceDay: (habitId: string, date: string) => void;

	getHabitStats: (habitId: string) => HabitStats;
	getCategoryStats: (categoryId: string) => CategoryStats;
}


export interface SyncPayload {
	categories: Category[];
	habits: Habit[];
	completions: Completion[]
	graceDays: GraceDay[]
	lastSyncAt: number;
}

export interface AuthResponse {
	user: User;
	token: string;
}

