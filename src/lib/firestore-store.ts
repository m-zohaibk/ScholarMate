import { collection, deleteDoc, doc, getDocs, limit, orderBy, query, setDoc, where, writeBatch, type Firestore } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import type { QuizAttempt, StoredNote, StoredQuiz, StoredSource, StudyTask } from './study-store';

/**
 * Firestore usage is tuned for the free plan (50k reads and 20k writes a
 * day shared by every user):
 *
 * 1. Session cache. Within one app session, each collection is read from
 *    Firestore at most once per cache window. Moving between pages costs
 *    zero extra reads, because every save in this module writes through
 *    to the cache, so the cached copy is never stale for the user's own
 *    changes. Changes made on another device appear after the window or
 *    on the next full page load.
 * 2. In flight dedupe. Two components asking for the same collection at
 *    the same moment share one request.
 * 3. Caps on history collections. Attempts, notes and personal quizzes
 *    are read newest first with a generous cap, so a long time user's
 *    history cannot turn every page load into thousands of reads.
 * 4. Batch writes for plan building, so a whole plan is sent in a few
 *    requests instead of one request per session.
 */

const CACHE_TTL_MS = 5 * 60 * 1000;

type CacheEntry = { at: number; data: Array<Record<string, unknown> & { id: string }> };
const collectionCache = new Map<string, CacheEntry>();
const inflight = new Map<string, Promise<Array<Record<string, unknown> & { id: string }>>>();

function requireUser(user: User | null) {
  return user?.uid || null;
}

function cacheUpsert(key: string, item: { id: string } & Record<string, unknown>) {
  const entry = collectionCache.get(key);
  if (!entry) return;
  const index = entry.data.findIndex((existing) => existing.id === item.id);
  if (index >= 0) entry.data[index] = item as Record<string, unknown> & { id: string };
  else entry.data.push(item as Record<string, unknown> & { id: string });
}

function cacheRemove(key: string, id: string) {
  const entry = collectionCache.get(key);
  if (!entry) return;
  entry.data = entry.data.filter((existing) => existing.id !== id);
}

interface ReadOptions {
  orderField?: string;
  cap?: number;
}

async function readCollection<T>(key: string, load: () => Promise<T[]>): Promise<T[]> {
  const hit = collectionCache.get(key);
  if (hit && Date.now() - hit.at < CACHE_TTL_MS) return [...hit.data] as T[];
  const pending = inflight.get(key);
  if (pending) return [...(await pending)] as T[];
  const promise = (async () => {
    const data = (await load()) as Array<Record<string, unknown> & { id: string }>;
    collectionCache.set(key, { at: Date.now(), data });
    return data;
  })();
  inflight.set(key, promise);
  try {
    return [...(await promise)] as T[];
  } finally {
    inflight.delete(key);
  }
}

async function readUserCollection<T>(firestore: Firestore, user: User | null, name: string, options?: ReadOptions) {
  const uid = requireUser(user);
  if (!uid) return [] as T[];
  return readCollection<T>(`${uid}/${name}`, async () => {
    const ref = collection(firestore, 'userProfiles', uid, name);
    const snapshot = options?.orderField
      ? await getDocs(query(ref, orderBy(options.orderField, 'desc'), limit(options.cap ?? 300)))
      : await getDocs(ref);
    return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as T);
  });
}

async function writeUserDocument(firestore: Firestore, user: User | null, name: string, id: string, data: Record<string, unknown>, ownerField: string) {
  const uid = requireUser(user);
  if (!uid) return;
  await setDoc(doc(firestore, 'userProfiles', uid, name, id), { ...data, [ownerField]: uid }, { merge: true });
  cacheUpsert(`${uid}/${name}`, { ...(data as { id: string }), id });
}

export async function loadNotes(firestore: Firestore, user: User | null) {
  return readUserCollection<StoredNote>(firestore, user, 'notes', { orderField: 'createdAt', cap: 200 });
}

export async function saveNoteToFirestore(firestore: Firestore, user: User | null, note: StoredNote) {
  return writeUserDocument(firestore, user, 'notes', note.id, note, 'studentId');
}

export async function loadTasks(firestore: Firestore, user: User | null) {
  return readUserCollection<StudyTask>(firestore, user, 'studySchedules');
}

export async function saveTaskToFirestore(firestore: Firestore, user: User | null, task: StudyTask) {
  return writeUserDocument(firestore, user, 'studySchedules', task.id, task, 'studentId');
}

/** Sends many task writes as batched requests (chunks of 400 documents). */
export async function saveTasksToFirestore(firestore: Firestore, user: User | null, tasks: StudyTask[]) {
  const uid = requireUser(user);
  if (!uid || !tasks.length) return;
  for (let start = 0; start < tasks.length; start += 400) {
    const batch = writeBatch(firestore);
    for (const task of tasks.slice(start, start + 400)) {
      batch.set(doc(firestore, 'userProfiles', uid, 'studySchedules', task.id), { ...task, studentId: uid }, { merge: true });
    }
    await batch.commit();
  }
  for (const task of tasks) cacheUpsert(`${uid}/studySchedules`, task);
}

export async function deleteTaskFromFirestore(firestore: Firestore, user: User | null, taskId: string) {
  const uid = requireUser(user);
  if (!uid) return;
  await deleteDoc(doc(firestore, 'userProfiles', uid, 'studySchedules', taskId));
  cacheRemove(`${uid}/studySchedules`, taskId);
}

/** Sends many task deletes as batched requests (chunks of 400 documents). */
export async function deleteTasksFromFirestore(firestore: Firestore, user: User | null, taskIds: string[]) {
  const uid = requireUser(user);
  if (!uid || !taskIds.length) return;
  for (let start = 0; start < taskIds.length; start += 400) {
    const batch = writeBatch(firestore);
    for (const taskId of taskIds.slice(start, start + 400)) {
      batch.delete(doc(firestore, 'userProfiles', uid, 'studySchedules', taskId));
    }
    await batch.commit();
  }
  for (const taskId of taskIds) cacheRemove(`${uid}/studySchedules`, taskId);
}

export async function loadPersonalQuizzes(firestore: Firestore, user: User | null) {
  return readUserCollection<StoredQuiz>(firestore, user, 'personalQuizzes', { orderField: 'createdAt', cap: 200 });
}

export async function saveQuizToFirestore(firestore: Firestore, user: User | null, quiz: StoredQuiz) {
  return writeUserDocument(firestore, user, 'personalQuizzes', quiz.id, quiz, 'creatorId');
}

export async function loadAttempts(firestore: Firestore, user: User | null) {
  return readUserCollection<QuizAttempt>(firestore, user, 'quizAttempts', { orderField: 'completedAt', cap: 300 });
}

export async function saveAttemptToFirestore(firestore: Firestore, user: User | null, attempt: QuizAttempt) {
  return writeUserDocument(firestore, user, 'quizAttempts', attempt.id, attempt, 'studentId');
}

export async function loadSources(firestore: Firestore, user: User | null) {
  return readUserCollection<StoredSource>(firestore, user, 'sources');
}

/** Anonymous-per-student result recorded on a teacher's published quiz, for class insights. */
export type AttemptStat = {
  id: string;
  topic: string;
  score: number;
  total: number;
  completedAt: string;
  studentId?: string;
};

export async function saveAttemptStatToFirestore(firestore: Firestore, user: User | null, quizId: string, stat: AttemptStat) {
  const uid = requireUser(user);
  if (!uid) return;
  await setDoc(doc(firestore, 'publishedQuizzes', quizId, 'attemptStats', stat.id), { ...stat, studentId: uid });
  cacheUpsert(`attemptStats/${quizId}`, { ...stat, studentId: uid });
}

export async function loadAttemptStats(firestore: Firestore, user: User | null, quizId: string) {
  if (!requireUser(user)) return [] as AttemptStat[];
  return readCollection<AttemptStat>(`attemptStats/${quizId}`, async () => {
    const snapshot = await getDocs(query(collection(firestore, 'publishedQuizzes', quizId, 'attemptStats'), orderBy('completedAt', 'desc'), limit(300)));
    return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as AttemptStat);
  });
}

export async function loadPublishedQuizzes(firestore: Firestore, user: User | null) {
  if (!requireUser(user)) return [] as StoredQuiz[];
  const quizzes = await readCollection<StoredQuiz>('publishedQuizzes/all', async () => {
    const snapshot = await getDocs(query(collection(firestore, 'publishedQuizzes'), where('isPublic', '==', true), limit(50)));
    return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as StoredQuiz);
  });
  return quizzes.filter((quiz) => quiz.published);
}

export async function savePublishedQuizToFirestore(firestore: Firestore, user: User | null, quiz: StoredQuiz) {
  const uid = requireUser(user);
  if (!uid) return;
  await setDoc(doc(firestore, 'publishedQuizzes', quiz.id), { ...quiz, creatorId: uid, isPublic: quiz.published, sharedWithStudents: {} }, { merge: true });
  cacheUpsert('publishedQuizzes/all', { ...quiz, creatorId: uid, isPublic: quiz.published });
}
