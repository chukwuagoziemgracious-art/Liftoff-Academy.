import { apiRequest } from './api';
import type {
  Lesson,
  OfflineSyncAction,
  PrescribedNovel,
  Quiz,
  QuizQuestionPublic,
  StudyPlan,
  SubjectSummary,
  SyllabusTopic,
} from '../types/app';

export interface OfflinePracticeItem {
  id: string;
  subjectId: string;
  subjectName: string;
  syllabusTopicId: string | null;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionText: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface OfflineQuizBundle extends Quiz {
  questions: Array<
    QuizQuestionPublic & {
      correctIndex: number;
      explanation: string;
    }
  >;
}

export interface OfflineBundlePayload {
  downloadedAt: string;
  subjects: SubjectSummary[];
  lessons: Lesson[];
  syllabusTopics: SyllabusTopic[];
  quizzes: OfflineQuizBundle[];
  offlinePracticeQuestions: OfflinePracticeItem[];
  prescribedNovel: PrescribedNovel;
  studyPlan: StudyPlan | null;
}

const DB_NAME = 'liftoff_academy_offline';
const DB_VERSION = 1;
const STORE_KV = 'kv';
const STORE_QUEUE = 'sync_queue';

const BUNDLE_KEY = 'study_pack';
const BOOKMARK_LESSONS_KEY = 'bookmarked_lessons';

function openOfflineDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_KV)) {
        db.createObjectStore(STORE_KV);
      }
      if (!db.objectStoreNames.contains(STORE_QUEUE)) {
        db.createObjectStore(STORE_QUEUE, { keyPath: 'syncId' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open offline storage'));
  });
}

async function kvGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openOfflineDb();
    return await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STORE_KV, 'readonly');
      const store = tx.objectStore(STORE_KV);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function kvSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_KV, 'readwrite');
      const store = tx.objectStore(STORE_KV);
      const req = store.put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore storage quota / private mode failures cleanly
  }
}

async function kvDelete(key: string): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_KV, 'readwrite');
      const store = tx.objectStore(STORE_KV);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore
  }
}

export async function getOfflineBundle(): Promise<OfflineBundlePayload | null> {
  return kvGet<OfflineBundlePayload>(BUNDLE_KEY);
}

export async function downloadOfflineBundle(subjectIds?: string[]): Promise<OfflineBundlePayload> {
  const query =
    subjectIds && subjectIds.length > 0
      ? `?subjectIds=${encodeURIComponent(subjectIds.join(','))}`
      : '';
  const payload = await apiRequest<OfflineBundlePayload>(`/api/offline/bundle${query}`);
  await kvSet(BUNDLE_KEY, payload);
  return payload;
}

export async function clearOfflineBundle(): Promise<void> {
  await kvDelete(BUNDLE_KEY);
}

export async function getBookmarkedLessonIds(): Promise<string[]> {
  return (await kvGet<string[]>(BOOKMARK_LESSONS_KEY)) ?? [];
}

export async function toggleBookmarkedLessonId(lessonId: string): Promise<string[]> {
  const current = await getBookmarkedLessonIds();
  const next = current.includes(lessonId)
    ? current.filter((id) => id !== lessonId)
    : [lessonId, ...current];
  await kvSet(BOOKMARK_LESSONS_KEY, next);
  return next;
}

export async function getPendingSyncActions(): Promise<OfflineSyncAction[]> {
  try {
    const db = await openOfflineDb();
    return await new Promise<OfflineSyncAction[]>((resolve, reject) => {
      const tx = db.transaction(STORE_QUEUE, 'readonly');
      const req = tx.objectStore(STORE_QUEUE).getAll();
      req.onsuccess = () => resolve((req.result as OfflineSyncAction[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function getPendingSyncCount(): Promise<number> {
  const items = await getPendingSyncActions();
  return items.length;
}

function makeSyncId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sync-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export async function queueOfflineAction(
  actionInput:
    | { type: 'lesson_complete'; lessonId: string; completed: boolean }
    | { type: 'syllabus_complete'; topicId: string; completed: boolean }
    | { type: 'reading_log'; subjectId: string; durationSeconds: number; dateKey: string }
    | {
        type: 'practice_result';
        outcomes: Array<{ questionId: string; selectedIndex: number | null; isCorrect: boolean }>;
      }
    | {
        type: 'novel_progress';
        lastChapterId: string | null;
        scrollPercent: number;
        bookmarkedChapterIds: string[];
        notesByChapter: Record<string, string>;
      },
): Promise<number> {
  const entry = {
    ...actionInput,
    syncId: makeSyncId(),
    timestamp: new Date().toISOString(),
  } as OfflineSyncAction;

  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_QUEUE, 'readwrite');
      const req = tx.objectStore(STORE_QUEUE).put(entry);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore
  }
  return getPendingSyncCount();
}

export async function syncPendingOfflineActions(): Promise<{
  processedCount: number;
  skippedDuplicates: number;
  remaining: number;
}> {
  const pending = await getPendingSyncActions();
  if (pending.length === 0) {
    return { processedCount: 0, skippedDuplicates: 0, remaining: 0 };
  }
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { processedCount: 0, skippedDuplicates: 0, remaining: pending.length };
  }

  const res = await apiRequest<{ processedCount: number; skippedDuplicates: number }>(
    '/api/student/offline-sync',
    {
      method: 'POST',
      body: { actions: pending },
    },
  );

  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_QUEUE, 'readwrite');
      const store = tx.objectStore(STORE_QUEUE);
      for (const item of pending) {
        store.delete(item.syncId);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }

  const remaining = await getPendingSyncCount();
  return {
    processedCount: res.processedCount,
    skippedDuplicates: res.skippedDuplicates,
    remaining,
  };
}

export async function getOfflineStorageEstimate(): Promise<{
  usageBytes: number;
  quotaBytes: number;
  lessonCount: number;
  questionCount: number;
  novelChaptersCount: number;
  downloadedAt: string | null;
  downloadedSubjectNames: string[];
}> {
  const bundle = await getOfflineBundle();
  let usageBytes = 0;
  let quotaBytes = 0;

  if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      usageBytes = est.usage ?? 0;
      quotaBytes = est.quota ?? 0;
    } catch {
      // Ignore
    }
  } else if (bundle) {
    usageBytes = JSON.stringify(bundle).length;
  }

  return {
    usageBytes,
    quotaBytes,
    lessonCount: bundle?.lessons.length ?? 0,
    questionCount:
      (bundle?.offlinePracticeQuestions.length ?? 0) +
      (bundle?.quizzes.reduce((s, q) => s + q.questions.length, 0) ?? 0),
    novelChaptersCount: bundle?.prescribedNovel.chapters.length ?? 0,
    downloadedAt: bundle?.downloadedAt ?? null,
    downloadedSubjectNames: bundle?.subjects.map((s) => s.name) ?? [],
  };
}
