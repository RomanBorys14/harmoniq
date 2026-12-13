import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { apiClient, isApiHttpError, isRequestAborted, type Me } from "@/api";

type AuthStatus = "checking" | "authenticated" | "guest" | "error";

type AuthContextValue = {
  status: AuthStatus;
  user: Me | null;
  isAuthenticated: boolean;
  isChecking: boolean;
  errorMessage: string | null;
  refreshUser: () => Promise<Me | null>;
  retry: () => Promise<Me | null>;
  clearAuth: () => void;
  cancelPendingRequests: () => void;
  updateUser: (
    nextUser: Me | null | ((current: Me | null) => Me | null),
  ) => void;
  runProtected: <T>(factory: () => Promise<T>) => Promise<T>;
  isArticleSavePending: (articleId: string) => boolean;
  toggleSavedArticle: (articleId: string) => Promise<string[] | null>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

const SESSION_ERROR_MESSAGE =
  "Session check failed. Please retry when your network is stable.";

type SavedArticlesResponse = {
  savedArticles: string[];
};

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

const isValidMePayload = (value: unknown): value is Me => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const me = value as Partial<Me>;

  return (
    typeof me._id === "string" &&
    typeof me.name === "string" &&
    typeof me.email === "string" &&
    (typeof me.avatarUrl === "string" || me.avatarUrl === null) &&
    typeof me.articlesCount === "number" &&
    isStringArray(me.savedArticles) &&
    isStringArray(me.subscriptions)
  );
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [status, setStatus] = useState<AuthStatus>("checking");
  const [user, setUser] = useState<Me | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savePendingById, setSavePendingById] = useState<
    Record<string, boolean>
  >({});

  const requestIdRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const userRef = useRef<Me | null>(null);

  const clearAuth = useCallback(() => {
    setUser(null);
    setStatus("guest");
    setErrorMessage(null);
  }, []);

  const cancelPendingRequests = useCallback(() => {
    requestIdRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  const refreshUser = useCallback(async () => {
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("checking");
    setErrorMessage(null);

    try {
      const mePayload = await apiClient.get<unknown>("/users/me", {
        signal: controller.signal,
      });

      if (!isValidMePayload(mePayload)) {
        throw new Error("Invalid session payload.");
      }

      if (requestId !== requestIdRef.current) {
        return null;
      }

      setUser(mePayload);
      setStatus("authenticated");
      return mePayload;
    } catch (error) {
      if (isRequestAborted(error) || requestId !== requestIdRef.current) {
        return null;
      }

      if (isApiHttpError(error) && error.status === 401) {
        setUser(null);
        setStatus("guest");
        setErrorMessage(null);
        return null;
      }

      setUser(null);
      setStatus("error");
      setErrorMessage(SESSION_ERROR_MESSAGE);
      return null;
    }
  }, []);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const retry = useCallback(() => refreshUser(), [refreshUser]);

  const updateUser = useCallback(
    (nextUser: Me | null | ((current: Me | null) => Me | null)) => {
      setUser((current) => {
        const resolved =
          typeof nextUser === "function"
            ? (nextUser as (currentValue: Me | null) => Me | null)(current)
            : nextUser;

        if (resolved) {
          setStatus("authenticated");
          setErrorMessage(null);
        }

        return resolved;
      });
    },
    [],
  );

  const runProtected = useCallback(
    async <T,>(factory: () => Promise<T>) => {
      try {
        return await factory();
      } catch (error) {
        if (isApiHttpError(error) && error.status === 401) {
          clearAuth();
        }
        throw error;
      }
    },
    [clearAuth],
  );

  const isArticleSavePending = useCallback(
    (articleId: string) => Boolean(savePendingById[articleId]),
    [savePendingById],
  );

  const toggleSavedArticle = useCallback(
    async (articleId: string) => {
      const normalizedArticleId = articleId.trim();
      if (!normalizedArticleId) {
        return null;
      }

      const currentUser = userRef.current;
      if (!currentUser || savePendingById[normalizedArticleId]) {
        return currentUser?.savedArticles ?? null;
      }

      setSavePendingById((current) => ({
        ...current,
        [normalizedArticleId]: true,
      }));

      try {
        const isSaved = currentUser.savedArticles.includes(normalizedArticleId);
        const endpoint = `/users/me/saved/${encodeURIComponent(normalizedArticleId)}`;

        const response = isSaved
          ? await runProtected(() =>
              apiClient.delete<SavedArticlesResponse>(endpoint),
            )
          : await runProtected(() =>
              apiClient.post<SavedArticlesResponse>(endpoint),
            );

        const nextSavedArticles = Array.isArray(response.savedArticles)
          ? response.savedArticles
          : currentUser.savedArticles;

        updateUser((prevUser) => {
          if (!prevUser) {
            return prevUser;
          }

          return {
            ...prevUser,
            savedArticles: nextSavedArticles,
          };
        });

        return nextSavedArticles;
      } finally {
        setSavePendingById((current) => {
          const next = { ...current };
          delete next[normalizedArticleId];
          return next;
        });
      }
    },
    [runProtected, savePendingById, updateUser],
  );

  useEffect(() => {
    void refreshUser();

    return () => {
      abortRef.current?.abort();
    };
  }, [refreshUser]);

  const value = useMemo(
    () => ({
      status,
      user,
      isAuthenticated: status === "authenticated" && Boolean(user),
      isChecking: status === "checking",
      errorMessage,
      refreshUser,
      retry,
      clearAuth,
      cancelPendingRequests,
      updateUser,
      runProtected,
      isArticleSavePending,
      toggleSavedArticle,
    }),
    [
      cancelPendingRequests,
      clearAuth,
      errorMessage,
      refreshUser,
      retry,
      runProtected,
      status,
      user,
      updateUser,
      isArticleSavePending,
      toggleSavedArticle,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
