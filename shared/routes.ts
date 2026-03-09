import { z } from "zod";
import { reviewSchema } from "./schema";

export const api = {
  reports: {
    get: {
      method: "GET" as const,
      path: "/api/reports",
      responses: {
        200: z.object({
          globalReport: z.string(),
          weeklyReport: z.string()
        })
      }
    }
  },
  reviews: {
    list: {
      method: "GET" as const,
      path: "/api/reviews",
      responses: {
        200: z.array(reviewSchema)
      }
    }
  },
  agent: {
    run: {
      method: "POST" as const,
      path: "/api/agent/run",
      responses: {
        200: z.object({
          message: z.string(),
          output: z.string()
        }),
        500: z.object({
          message: z.string(),
          output: z.string()
        })
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}