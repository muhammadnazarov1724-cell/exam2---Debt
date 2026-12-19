import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";

const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const Dolgi = lazy(() => import("./pages/Dolgi/Dolgi"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const Papki = lazy(() => import("./pages/Papki/Papki"));
const Register = lazy(() => import("./pages/Register/Register"));
const Login = lazy(() => import("./pages/Login/Login"));
const Profile = lazy(() => import("./pages/Profile/Profile"));
const DebtDetails = lazy(() => import("./pages/Dolgi/DebtDetails"));

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/register",
      element: (
        <Suspense fallback={<h1>Loading...</h1>}>
          <Register />
        </Suspense>
      ),
    },
    {
      path: "/login",
      element: (
        <Suspense fallback={<h1>Loading...</h1>}>
          <Login />
        </Suspense>
      ),
    },
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<h1>Loading...</h1>}>
              <Dashboard />
            </Suspense>
          ),
        },
        {
          path: "/dolgi",
          element: (
            <Suspense fallback={<h1>Loading...</h1>}>
              <Dolgi />
            </Suspense>
          ),
        },
        {
          path: "/dolgi/:id",
          element: (
            <Suspense fallback={<h1>Loading...</h1>}>
              <DebtDetails />
            </Suspense>
          ),
        },
        {
          path: "/contacts",
          element: (
            <Suspense fallback={<h1>Loading...</h1>}>
              <Contact />
            </Suspense>
          ),
        },
        {
          path: "/papki",
          element: (
            <Suspense fallback={<h1>Loading...</h1>}>
              <Papki />
            </Suspense>
          ),
        },
        {
          path: "profile",
          element: (
            <Suspense fallback={<h1>Loading...</h1>}>
              <Profile />
            </Suspense>
          ),
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}
