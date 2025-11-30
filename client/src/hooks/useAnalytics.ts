import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { AnalyticsSummary } from "@shared/schema";

type EventType = 'calculation' | 'scenario_saved' | 'pdf_export' | 'sample_data_loaded' | 'tutorial_viewed';

interface TrackEventParams {
  eventType: EventType;
  eventData?: Record<string, unknown>;
}

export function useAnalytics() {
  const trackMutation = useMutation({
    mutationFn: async ({ eventType, eventData }: TrackEventParams) => {
      const response = await apiRequest('/api/analytics/track', 'POST', {
        eventType,
        eventData,
      });
      return response;
    },
  });

  const trackEvent = (eventType: EventType, eventData?: Record<string, unknown>) => {
    trackMutation.mutate({ eventType, eventData });
  };

  return {
    trackEvent,
    isTracking: trackMutation.isPending,
  };
}

export function useAnalyticsSummary() {
  return useQuery<AnalyticsSummary>({
    queryKey: ['/api/analytics/summary'],
    staleTime: 30000,
  });
}
