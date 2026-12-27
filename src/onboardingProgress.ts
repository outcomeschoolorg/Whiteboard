// Onboarding progress is kept per user in localStorage: the API has no field for it yet.
type Track = "student" | "instructor";

export interface Progress {
  videoDone: boolean;
  /** Highest step opened so far, counting from 1 (0 = none). */
  visited: number;
}

/** Student step paths, in order. */
export const STUDENT_STEPS = [
  "step-one",
  "step-two",
  "step-three",
  "step-four",
  "step-five",
  "step-six",
  "step-seven",
  "step-eight",
  "step-nine",
  "step-ten",
  "step-eleven",
  "step-twelve",
  "end-step",
];

const keyFor = (track: Track, userId = "") => `onboarding:${track}:${userId}`;

export const getProgress = (track: Track, userId?: string): Progress => {
  try {
    const saved = JSON.parse(localStorage.getItem(keyFor(track, userId)) || "{}");
    return { videoDone: saved?.videoDone === true, visited: Number(saved?.visited) || 0 };
  } catch {
    return { videoDone: false, visited: 0 };
  }
};

const save = (track: Track, userId: string | undefined, progress: Progress) =>
  localStorage.setItem(keyFor(track, userId), JSON.stringify(progress));

export const markVideoDone = (track: Track, userId?: string) =>
  save(track, userId, { ...getProgress(track, userId), videoDone: true });

export const markVisited = (track: Track, userId: string | undefined, step: number) => {
  const progress = getProgress(track, userId);
  if (step > progress.visited) save(track, userId, { ...progress, visited: step });
};

/** A step opens once the video is done and the step before it has been opened. */
export const canOpenStep = (progress: Progress, step: number) =>
  progress.videoDone && step >= 1 && step <= progress.visited + 1;

export const resumeStep = (progress: Progress, total: number) =>
  Math.min(Math.max(progress.visited, 1), total);
