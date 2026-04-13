import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, quizResults, studentAnswers } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function saveQuizResult(data: {
  studentName: string;
  studentEmail: string;
  totalScore: number;
  percentageScore: number;
  answers: Array<{
    questionId: number;
    studentAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }>;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    // Insert quiz result
    const insertResult = await db.insert(quizResults).values({
      studentName: data.studentName,
      studentEmail: data.studentEmail,
      totalScore: data.totalScore,
      percentageScore: data.percentageScore,
    });

    // Get the ID of the inserted result
    const results = await db.select().from(quizResults).where(eq(quizResults.studentEmail, data.studentEmail)).orderBy(desc(quizResults.createdAt)).limit(1);
    const quizResultId = results[0]?.id;

    if (!quizResultId) {
      throw new Error("Failed to retrieve inserted quiz result ID");
    }

    // Insert student answers
    if (data.answers.length > 0) {
      await db.insert(studentAnswers).values(
        data.answers.map((answer) => ({
          quizResultId,
          questionId: answer.questionId,
          studentAnswer: answer.studentAnswer,
          correctAnswer: answer.correctAnswer,
          isCorrect: answer.isCorrect ? 1 : 0,
        }))
      );
    }

    return { id: quizResultId, ...data };
  } catch (error) {
    console.error("[Database] Failed to save quiz result:", error);
    throw error;
  }
}

export async function getAllQuizResults() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get quiz results: database not available");
    return [];
  }

  try {
    const results = await db.select().from(quizResults).orderBy(desc(quizResults.createdAt));
    return results;
  } catch (error) {
    console.error("[Database] Failed to get quiz results:", error);
    throw error;
  }
}

export async function getQuizResultById(id: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get quiz result: database not available");
    return null;
  }

  try {
    const result = await db
      .select()
      .from(quizResults)
      .where(eq(quizResults.id, id))
      .limit(1);

    if (result.length === 0) return null;

    const answers = await db
      .select()
      .from(studentAnswers)
      .where(eq(studentAnswers.quizResultId, id));

    return { ...result[0], answers };
  } catch (error) {
    console.error("[Database] Failed to get quiz result:", error);
    throw error;
  }
}
