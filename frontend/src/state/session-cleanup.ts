type SessionCleanupCallback = () => void;

const sessionAborters = new Set<SessionCleanupCallback>();
const sessionResetters = new Set<SessionCleanupCallback>();

const safeRun = (callback: SessionCleanupCallback) => {
  try {
    callback();
  } catch {
    // Ignore cleanup errors to keep logout flow stable.
  }
};

export const registerSessionAborter = (callback: SessionCleanupCallback) => {
  sessionAborters.add(callback);
  return () => {
    sessionAborters.delete(callback);
  };
};

export const registerSessionReset = (callback: SessionCleanupCallback) => {
  sessionResetters.add(callback);
  return () => {
    sessionResetters.delete(callback);
  };
};

export const runSessionCleanup = () => {
  Array.from(sessionAborters).forEach((callback) => {
    safeRun(callback);
  });

  Array.from(sessionResetters).forEach((callback) => {
    safeRun(callback);
  });
};
