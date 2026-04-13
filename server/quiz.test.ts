import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createContext(role: "admin" | "user" = "user"): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return ctx;
}

describe("quiz.submitResults", () => {
  it("should accept and save quiz results from public users", async () => {
    const ctx = createContext("user");
    const caller = appRouter.createCaller(ctx);

    // Create 30 answers (required by validation)
    const answers = Array.from({ length: 30 }, (_, i) => ({
      questionId: i + 1,
      studentAnswer: "a" as const,
      correctAnswer: i < 25 ? "a" : "b",
      isCorrect: i < 25,
    }));

    const result = await caller.quiz.submitResults({
      studentName: "João Silva",
      studentEmail: "joao@example.com",
      totalScore: 25,
      percentageScore: 83,
      answers,
    });

    expect(result).toBeDefined();
    expect(result.studentName).toBe("João Silva");
    expect(result.studentEmail).toBe("joao@example.com");
    expect(result.totalScore).toBe(25);
    expect(result.percentageScore).toBe(83);
    expect(result.answers).toHaveLength(30);
  });

  it("should reject invalid email", async () => {
    const ctx = createContext("user");
    const caller = appRouter.createCaller(ctx);

    const answers = Array.from({ length: 30 }, (_, i) => ({
      questionId: i + 1,
      studentAnswer: "a" as const,
      correctAnswer: "a",
      isCorrect: true,
    }));

    try {
      await caller.quiz.submitResults({
        studentName: "Test",
        studentEmail: "invalid-email",
        totalScore: 30,
        percentageScore: 100,
        answers,
      });
      expect(true).toBe(false);
    } catch (error: any) {
      expect(error.message).toContain("email");
    }
  });

  it("should reject empty name", async () => {
    const ctx = createContext("user");
    const caller = appRouter.createCaller(ctx);

    const answers = Array.from({ length: 30 }, (_, i) => ({
      questionId: i + 1,
      studentAnswer: "a" as const,
      correctAnswer: "a",
      isCorrect: true,
    }));

    try {
      await caller.quiz.submitResults({
        studentName: "",
        studentEmail: "test@example.com",
        totalScore: 30,
        percentageScore: 100,
        answers,
      });
      expect(true).toBe(false);
    } catch (error: any) {
      expect(error.message).toContain("obrigatório");
    }
  });
});

describe("quiz.getAllResults", () => {
  it("should deny access to non-admin users", async () => {
    const ctx = createContext("user");
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.quiz.getAllResults();
      expect(true).toBe(false);
    } catch (error: any) {
      expect(error.message).toContain("admin");
    }
  });

  it("should allow admin users to view all results", async () => {
    const ctx = createContext("admin");
    const caller = appRouter.createCaller(ctx);

    const results = await caller.quiz.getAllResults();
    expect(Array.isArray(results)).toBe(true);
  });
});

describe("quiz.getResultById", () => {
  it("should deny access to non-admin users", async () => {
    const ctx = createContext("user");
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.quiz.getResultById({ id: 1 });
      expect(true).toBe(false);
    } catch (error: any) {
      expect(error.message).toContain("admin");
    }
  });

  it("should allow admin users to view specific result", async () => {
    const ctx = createContext("admin");
    const caller = appRouter.createCaller(ctx);

    const result = await caller.quiz.getResultById({ id: 999 });
    expect(result === null || result !== undefined).toBe(true);
  });
});
