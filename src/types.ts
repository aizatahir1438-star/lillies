export type Mood = 'lost' | 'unmotivated' | 'overwhelmed' | 'peaceful' | 'focused';

export interface GrowthTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  chapterId: string;
  bookId: string;
}

export interface Chapter {
  id: string;
  title: string;
  openingThought: string;
  insight: string;
  realExample: string;
  growthStep: string;
  reflectionPrompt: string;
  closingLine: string;
  content: string; // Markdown
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'Self-Discovery' | 'Discipline' | 'Mental Peace' | 'Motivation' | 'Habits';
  coverImage: string;
  description: string;
  chapters: Chapter[];
  moods: Mood[];
}

export interface UserProgress {
  completedChapters: string[]; // chapterIds
  tasks: GrowthTask[];
  streak: number;
  bloomLevel: number;
  lastReadBookId?: string;
}
