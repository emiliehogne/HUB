export type ModuleId = 'welcome' | 'explore' | 'analyze' | 'contribute' | 'final' | 'completion';

export type ActivityKind = 'quiz' | 'scavenger' | 'reflection' | 'data-challenge' | 'assignment' | 'peer-review' | 'notebook';

export interface QuizOption {
  id: string;
  label: string;
  correct?: boolean;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
  explanation: string;
}

export interface QuizActivityContent {
  kind: 'quiz';
  questions: QuizQuestion[];
}

export interface ScavengerItem {
  id: string;
  name: string;
  hint: string;
  tag: string;
}

export interface ScavengerActivityContent {
  kind: 'scavenger';
  items: ScavengerItem[];
}

export interface ReflectionActivityContent {
  kind: 'reflection';
  prompt: string;
  placeholder: string;
}

export interface DataChallengeActivityContent {
  kind: 'data-challenge';
  chartType: 'line' | 'bar' | 'area';
  data: { label: string; value: number; value2?: number }[];
  unit: string;
  question: QuizQuestion;
}

export interface AssignmentActivityContent {
  kind: 'assignment';
  brief: string;
  deliverables: string[];
  datasetOptions: string[];
}

export interface PeerReviewActivityContent {
  kind: 'peer-review';
  submissions: {
    id: string;
    author: string;
    avatarColor: string;
    title: string;
    summary: string;
    stars: number;
  }[];
}

export interface NotebookTableOutput {
  kind: 'table';
  columns: string[];
  rows: (string | number)[][];
}

export interface NotebookChartOutput {
  kind: 'chart';
  data: { label: string; value: number }[];
  color: string;
}

export type NotebookOutput = NotebookTableOutput | NotebookChartOutput;

export interface NotebookCell {
  id: string;
  type: 'markdown' | 'code';
  source: string;
  output?: NotebookOutput;
}

export interface NotebookExercise {
  starterCode: string;
  /** Regex (source string) the student's code must match to be considered correct. */
  solutionPattern: string;
  hint: string;
  successMessage: string;
  successChart: { data: { label: string; value: number }[]; color: string };
  errorMessage: string;
}

export interface NotebookActivityContent {
  kind: 'notebook';
  cells: NotebookCell[];
  exercise: NotebookExercise;
}

export type ActivityContent =
  | QuizActivityContent
  | ScavengerActivityContent
  | ReflectionActivityContent
  | DataChallengeActivityContent
  | AssignmentActivityContent
  | PeerReviewActivityContent
  | NotebookActivityContent;

export interface Activity {
  id: string;
  title: string;
  description: string;
  xp: number;
  content: ActivityContent;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
  body: string[];
  xp: number;
}

export interface Module {
  id: ModuleId;
  title: string;
  tagline: string;
  description: string;
  color: string;
  icon: string;
  estimatedTime: string;
  lessons: Lesson[];
  activities: Activity[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  moduleId: ModuleId;
}
