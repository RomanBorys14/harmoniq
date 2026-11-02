import { Suspense, lazy } from "react";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import { AppLayout } from "./layout/AppLayout";

const HomePage = lazy(() =>
  import("./pages/HomePage").then((module) => ({ default: module.HomePage })),
);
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

const isAuthenticated = () => Boolean(localStorage.getItem("harmoniq_token"));

const Loader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(248,251,248,0.78)]">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-[hsl(var(--border))] border-t-transparent" />
  </div>
);

const PrivateRoute = () => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

const PublicOnlyRoute = () => {
  if (isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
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
      {
        element: <PrivateRoute />,
        children: [
          { path: "profile", element: <MyProfilePage /> },
          { path: "create", element: <CreateArticlePage /> },
        ],
      },
    ],
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/photo", element: <UploadPhotoPage /> },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);

export const App = () => {
  return (
    <Suspense fallback={<Loader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};
