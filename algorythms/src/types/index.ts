// Shared TypeScript types for the Algo Lab app

/** Tag type for a step */
export type StepTag =
  | 'SETUP' | 'COMPARE' | 'SWAP' | 'MOVE' | 'VISIT' | 'PUSH' | 'POP' | 'FOUND' | 'RECURSE' | 'RETURN' | 'DONE'
  | 'GROW' | 'INSERT' | 'DELETE' | 'MERGE' | 'SPLIT' | 'HASH'
  | 'ENQUEUE' | 'DEQUEUE' | 'HEAPIFY' | 'RELAX' | 'DP' | 'BIT' | 'INFO';

/** A single step within a lesson */
export interface LessonStep {
  id:             string;
  title:          string;
  tag:            StepTag;
  body:           string[];          // paragraphs
  pseudoLines:    number[];          // 1-based line indices to highlight
  diagramState:   DiagramState;
  insightValues?: InsightValue[];
}

/** Generic diagram state — interpreted by the diagram component for each lesson */
export interface DiagramState {
  type: string;
  data: Record<string, unknown>;
}

/** A key-value insight shown in the insight card */
export interface InsightValue {
  label: string;
  value: string;
  highlight?: boolean;
}

/** A complete lesson definition */
export interface LessonDef {
  id:         string;    // URL slug, e.g. "big-o-notation"
  chapterId:  number;    // 1-14
  lessonIdx:  number;    // 1-based within chapter
  totalInChapter: number;
  title:      string;
  pseudocode: string[];  // full pseudocode lines
  steps:      LessonStep[];
  insightLabel?: string; // e.g. "Steps taken"
}

/** Chapter definition */
export interface ChapterDef {
  id:      number;
  title:   string;
  lessons: { id: string; title: string }[];
}

/** Progress state stored in localStorage */
export interface ProgressState {
  completedLessons: Set<string>;
  lastLesson?:      string;
  lastStep?:        number;
  streakDays:       number;
  lastVisitDate?:   string;
  achievements:     string[];
}

/** Achievement definition */
export interface Achievement {
  id:          string;
  title:       string;
  description: string;
  icon:        string;
  condition:   (progress: ProgressState) => boolean;
}

/** Search result item */
export interface SearchResult {
  lessonId:   string;
  lessonTitle: string;
  chapterId:  number;
  chapterTitle: string;
}
