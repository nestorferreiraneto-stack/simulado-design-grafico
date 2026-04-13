import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { saveQuizResult, getAllQuizResults, getQuizResultById } from "./db";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  quiz: router({
    submitResults: publicProcedure
      .input(
        z.object({
          studentName: z.string().min(1, "Nome é obrigatório").max(255),
          studentEmail: z.string().email("E-mail inválido"),
          totalScore: z.number().int().min(0).max(30),
          percentageScore: z.number().int().min(0).max(100),
          answers: z.array(
            z.object({
              questionId: z.number().int().min(1).max(30),
              studentAnswer: z.enum(["a", "b", "c", "d", "e"]),
              correctAnswer: z.enum(["a", "b", "c", "d", "e"]),
              isCorrect: z.boolean(),
            })
          ).length(30, "Deve haver exatamente 30 respostas"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          return await saveQuizResult({
            studentName: input.studentName,
            studentEmail: input.studentEmail,
            totalScore: input.totalScore,
            percentageScore: input.percentageScore,
            answers: input.answers,
          });
        } catch (error) {
          console.error("Error saving quiz result:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Erro ao salvar resultado. Tente novamente.",
          });
        }
      }),

    getAllResults: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== 'admin') {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Apenas administradores podem visualizar resultados",
        });
      }
      try {
        return await getAllQuizResults();
      } catch (error) {
        console.error("Error fetching quiz results:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Erro ao buscar resultados",
        });
      }
    }),

    getResultById: protectedProcedure
      .input(
        z.object({
          id: z.number().int().min(1),
        })
      )
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== 'admin') {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Apenas administradores podem visualizar resultados",
          });
        }
        try {
          return await getQuizResultById(input.id);
        } catch (error) {
          console.error("Error fetching quiz result:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Erro ao buscar resultado",
          });
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
