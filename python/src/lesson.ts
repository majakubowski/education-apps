export interface RunResult {
  stdout?: string;
  files?: Record<string, string>;
  error?: string | null;
}

export interface ExerciseCheck {
  stdout: string;
  files?: Record<string, string>;
}

export interface Exercise {
  title: string;
  instruction: string;
  input: string;
  output: string;
  hint: string;
  harder?: string;
  challenge?: {instruction: string; input: string; output: string};
  starter: string;
  solution: string;
  stdin?: string[];
  files?: Record<string, string>;
  check: ExerciseCheck;
}

export interface Lesson {
  id: string;
  cat: number;
  title: string;
  goal: string;
  story: string;
  steps: string[];
  code: string;
  output: string;
  explain: string[];
  task: Exercise;
  adv?: string;
  visual?: string | null;
  complexity?: string;
  library?: string;
  level?: string;
  deeper?: string;
  code_language?: string;
  sample_input?: string;
  prereq?: string;
  trace?: string[][];
}

function normalizeOutput(value: string) {
  return value.replace(/\r\n/g, '\n').replace(/[\t ]+$/gm, '').trimEnd();
}

export function passes(check: ExerciseCheck, run: RunResult) {
  return !run.error && typeof run.stdout === 'string' &&
    normalizeOutput(run.stdout) === normalizeOutput(check.stdout) &&
    Object.entries(check.files ?? {}).every(([name, content]) => run.files?.[name] === content);
}
