export const retryStrategies = {
  exponentialBackoff: (attemptIndex) =>
    Math.min(1000 * 2 ** attemptIndex, 30000),

  linearBackoff: (attemptIndex) => Math.min(1000 * (attemptIndex + 1), 10000),

  fixedDelay: (attemptIndex) => 2000,

  noRetry: () => false,

  retryOnNetworkError: (failureCount, error) => {
    if (error.status === 404) return false;
    if (error.status === 401) return false;
    if (error.status === 403) return false;
    return failureCount < 3;
  },

  retryOnServerError: (failureCount, error) => {
    if (error.status >= 400 && error.status < 500) return false;
    return failureCount < 3;
  },
};
