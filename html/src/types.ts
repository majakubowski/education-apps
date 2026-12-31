export type EditorTab = 'html' | 'css' | 'javascript';

export interface Theory {
  what: string;
  example: string;
  steps: string[];
  questions?: [question: string, answer: string][];
  tip: string;
  extra: string;
}

export type LayoutViews = Record<number, Document>;

export interface Check<Input> {
  label: string;
  run: (input: Input, views: LayoutViews) => unknown;
}

export type PreviewSample = string | { fields: Record<string, string> };

export interface FunctionTest {
  name: string;
  args: string[];
}

export interface PreviewOptions {
  samples: PreviewSample[];
  testFunction?: FunctionTest;
  checkNamedHandler: boolean;
  checkScope: boolean;
}

export interface JavaScriptPreview {
  start: { output: string; logs: string[] };
  runs: ({
    name?: string;
    output: string;
    logs?: string[];
    fields?: Record<string, string>;
    submitted?: boolean;
    prevented?: boolean;
  })[];
  errors: string[];
  functionResults?: { argument: string; value: unknown }[];
  namedClickHandler: boolean;
  localGroupName: boolean;
}

interface LessonContent {
  id: number;
  chapter: number;
  title: string;
  goal: string;
  info: string;
  starterHTML: string;
  answerHTML: string;
  starterCSS: string;
  answerCSS: string;
  hints: string[];
  theory: Theory;
  widePreview?: boolean;
  wireframe?: string;
  hasSolution?: boolean;
  livePreview?: boolean;
  checkWidths?: number[];
  starterJS?: string;
  answerJS?: string;
  jsMarkup?: string;
  samples?: PreviewSample[];
  testFunction?: FunctionTest;
  scriptChecks?: Check<JavaScriptPreview>[];
}

export type Lesson = LessonContent & (
  | { mode: 'javascript'; checks: Check<JavaScriptPreview>[] }
  | { mode: 'html' | 'css' | 'both' | 'full'; checks: Check<Document>[] }
);

export interface NavigationLesson {
  id: number;
  title: string;
  marker: string | number;
  completed: boolean;
  selected: boolean;
  select: () => void;
}

export interface Navigation {
  progress: number;
  progressLabel: string;
  chapters: {
    index: number;
    name: string;
    icon: string;
    active: boolean;
    expanded: boolean;
    completed: number;
    lessons: NavigationLesson[];
    toggle: () => void;
  }[];
}

export type Draft = Partial<Record<EditorTab, string>>;
export interface Progress {
  completed: number[];
  drafts: Record<string, Draft>;
  lastId: number;
}
