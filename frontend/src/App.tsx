import { Suspense, lazy } from "react";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import { ErrorToast } from "@/components/ErrorToast";
import { LoaderOverlay } from "@/components/ui/LoaderOverlay";
import { AppLayout } from "./layout/AppLayout";
import { HomePage } from "./pages/HomePage";
import { AsyncUiProvider, useAsyncUi } from "@/state/async-ui";
import { AuthProvider, useAuth } from "@/state/auth";
import { RegistrationFlowProvider } from "@/state/registration-flow";
const ArticlesPage = lazy(() =>
  import("./pages/ArticlesPage").then((module) => ({
    default: module.ArticlesPage,
  })),
);
const CreatorsPage = lazy(() =>
  import("./pages/CreatorsPage").then((module) => ({
    default: module.CreatorsPage,
  })),
);
const MyProfilePage = lazy(() =>
  import("./pages/MyProfilePage").then((module) => ({
    default: module.MyProfilePage,
  })),
);
const AuthorProfilePage = lazy(() =>
  import("./pages/AuthorProfilePage").then((module) => ({
    default: module.AuthorProfilePage,
  })),
);
const LoginPage = lazy(() =>
  import("./pages/LoginPage").then((module) => ({ default: module.LoginPage })),
);
const RegisterPage = lazy(() =>
  import("./pages/RegisterPage").then((module) => ({
    default: module.RegisterPage,
  })),
);
const UploadPhotoPage = lazy(() =>
  import("./pages/UploadPhotoPage").then((module) => ({
    default: module.UploadPhotoPage,
  })),
);
const CreateArticlePage = lazy(() =>
  import("./pages/CreateArticlePage").then((module) => ({
    default: module.CreateArticlePage,
  })),
);
const ArticleDetailsPage = lazy(() =>
  import("./pages/ArticleDetailsPage").then((module) => ({
    default: module.ArticleDetailsPage,
  })),
);

const PrivateRoute = () => {
  const { status, isAuthenticated, retry } = useAuth();

  if (status === "checking") {
    return <LoaderOverlay />;
  }

  if (status === "error") {
    return (
      <div className="app-container section-space">
        <div className="card-surface mx-auto max-w-xl p-5 text-center min-[768px]:p-8">
          <p className="text-base font-semibold">
            Session check failed. Please retry.
          </p>
          <button
            type="button"
            onClick={() => {
              void retry();
            }}
            className="mt-4 inline-flex h-11 items-center justify-center rounded-full border border-[hsl(var(--border))] px-6 text-sm font-bold"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

const PublicOnlyRoute = () => {
  const { status, isAuthenticated } = useAuth();

  if (status === "checking") {
    return <Outlet />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

const RegistrationFlowRoute = () => {
  return (
    <RegistrationFlowProvider>
      <Outlet />
    </RegistrationFlowProvider>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "articles", element: <ArticlesPage /> },
      { path: "articles/:articleId", element: <ArticleDetailsPage /> },
      { path: "creators", element: <CreatorsPage /> },
      { path: "authors/:id", element: <AuthorProfilePage /> },
      {
        element: <PrivateRoute />,
        children: [
          { path: "profile", element: <MyProfilePage /> },
          { path: "create", element: <CreateArticlePage /> },
        ],
      },
      {
        element: <PublicOnlyRoute />,
        children: [
          { path: "login", element: <LoginPage /> },
          {
            element: <RegistrationFlowRoute />,
            children: [
              { path: "register", element: <RegisterPage /> },
              { path: "photo", element: <UploadPhotoPage /> },
            ],
          },
        ],
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);

const AppShell = () => {
  const { pendingCount, toasts, dismissToast } = useAsyncUi();
  const { status, errorMessage, retry } = useAuth();

  return (
    <>
      {status === "error" && errorMessage ? (
        <div className="fixed inset-x-0 top-0 z-[10000] flex justify-center px-3 py-3 min-[768px]:px-8">
          <div className="pointer-events-auto flex w-full max-w-[974px] items-center gap-3 rounded-xl border border-amber-500/40 bg-[rgb(255,248,197)] px-4 py-3 text-sm">
            <span className="flex-1 font-semibold">{errorMessage}</span>
            <button
              type="button"
              onClick={() => {
                void retry();
              }}
              className="inline-flex h-9 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-white px-4 text-xs font-bold"
            >
              Retry
            </button>
          </div>
        </div>
      ) : null}
      <Suspense fallback={<LoaderOverlay />}>
        <RouterProvider router={router} />
      </Suspense>
      <LoaderOverlay open={pendingCount > 0} />
      <ErrorToast toasts={toasts} onClose={dismissToast} />
    </>
  );
};

export const App = () => {
  return (
    <AsyncUiProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </AsyncUiProvider>
  );
};
