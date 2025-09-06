import { createBrowserRouter } from "react-router";
import { lazy } from "react";
import MainLayout from "@/layout/MainLayout";
import { withAuth } from "@/utils/useAuth";
import DashboardLayout from "@/layout/DashboardLayout";
import type { TRole } from "@/types";

// Public pages
const Home = lazy(() => import("@/pages/public/home"));
const About = lazy(() => import("@/pages/public/about"));
const Contact = lazy(() => import("@/pages/public/contact"));
const FAQ = lazy(() => import("@/pages/public/faq"));
const Guidelines = lazy(() => import("@/pages/public/guidelines"));
const Privacy = lazy(() => import("@/pages/public/privacy"));
const Terms = lazy(() => import("@/pages/public/terms"));
const UnauthorizedPage = lazy(() => import("@/pages/public/unauthorized"));
const NotFoundPage = lazy(() => import("@/pages/public/404"));

// Auth pages
const Login = lazy(() => import("@/pages/auth/login"));
const RegisterPage = lazy(() => import("@/pages/auth/register"));
const OTPVerifyPage = lazy(() => import("@/pages/auth/otp"));

// Dashboard pages
const AdminDashboard = lazy(() => import("@/pages/users/admin/dashboard"));
const UserDashboard = lazy(() => import("@/pages/users/user/dashboard"));

// user pages
const ProfileUser = lazy(() => import("@/pages/users/user/profile"));
const TrackingPage = lazy(() => import("@/pages/users/user/tracking"));

const ProfileAdmin = lazy(() => import("@/pages/users/admin/profile"));

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "faq", Component: FAQ },
      { path: "guidelines", Component: Guidelines },
      { path: "privacy", Component: Privacy },
      { path: "terms", Component: Terms },
    ],
  },
  { path: "/login", Component: Login },
  { path: "/register", Component: RegisterPage },
  { path: "/otp-verify", Component: OTPVerifyPage },
  { path: "/unauthorized", Component: UnauthorizedPage },

  {
    path: "/admin",
    Component: withAuth(DashboardLayout, "ADMIN" as TRole),
    children: [
      { index: true, Component: AdminDashboard },
      { path: "dashboard", Component: AdminDashboard },
      { path: "profile", Component: ProfileAdmin },
    ],
  },

  {
    path: "/user",
    Component: withAuth(DashboardLayout, "USER" as TRole),
    children: [
      { index: true, Component: UserDashboard },
      { path: "dashboard", Component: UserDashboard },
      { path: "profile", Component: ProfileUser },
      { path: "tracking", Component: TrackingPage },
    ],
  },

  { path: "*", Component: NotFoundPage },
]);
