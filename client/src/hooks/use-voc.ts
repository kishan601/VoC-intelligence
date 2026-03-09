import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

// GET /api/reports
export function useReports() {
  return useQuery({
    queryKey: [api.reports.get.path],
    queryFn: async () => {
      const res = await fetch(api.reports.get.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch reports");
      const data = await res.json();
      return api.reports.get.responses[200].parse(data);
    },
  });
}

// GET /api/reviews
export function useReviews() {
  return useQuery({
    queryKey: [api.reviews.list.path],
    queryFn: async () => {
      const res = await fetch(api.reviews.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch reviews");
      const data = await res.json();
      return api.reviews.list.responses[200].parse(data);
    },
  });
}

// POST /api/agent/run
export function useRunAgent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.agent.run.path, {
        method: api.agent.run.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || "Failed to run agent");
      }
      
      return api.agent.run.responses[200].parse(data);
    },
    onSuccess: () => {
      // Invalidate both queries to fetch fresh data after the agent runs
      queryClient.invalidateQueries({ queryKey: [api.reports.get.path] });
      queryClient.invalidateQueries({ queryKey: [api.reviews.list.path] });
    },
  });
}
