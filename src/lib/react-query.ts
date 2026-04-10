import { QueryClient } from "@tanstack/react-query";
import { QUERY_TIME, QUERY_RETRY } from "../constants/reactQuery";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: QUERY_TIME.CACHE_TIME,
      retry: QUERY_RETRY.DEFAULT,
      retryDelay: QUERY_TIME.RETRY_DELAY,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: false,
    },
  },
});
