import { Navigate, Route, Routes } from "react-router-dom";
import { Suspense } from "react";
import { useCookies } from "react-cookie";
import { jwtDecode } from "jwt-decode";

import DashboardLayout from "../../provider/DashboardLayout";
import AdminLayout from "./AdminLayout";

import PageLoading from "../../components/PageLoading";
import {
  AdminNews,
  Home,
  NewsCreate,
  SingleNews,
  UpdateNews,
} from "../../pages";
import { PATH } from "../../hooks/Path";

type TokenPayload = {
  id: number;
  role: "ADMIN" | "USER";
  exp: number;
  iat: number;
};

const DashboardRoutes = () => {
  const [cookies] = useCookies(["token"]);

  if (!cookies.token) {
    return <Navigate to={PATH.login} replace />;
  }

  let role: "ADMIN" | "USER" | null = null;
  try {
    const decoded: TokenPayload = jwtDecode(cookies.token);
    role = decoded.role;
  } catch (err) {
    console.error("Token decode error", err);
    return <Navigate to={PATH.login} replace />;
  }

  if (role === "ADMIN") {
    return (
      <Routes>
        <Route
          path="/admin/*"
          element={
            <AdminLayout>
              <Routes>
                <Route
                  path=""
                  element={
                    <Suspense fallback={<PageLoading />}>
                      <AdminNews />
                    </Suspense>
                  }
                />
                <Route
                  path="create"
                  element={
                    <Suspense fallback={<PageLoading />}>
                      <NewsCreate />
                    </Suspense>
                  }
                />
                <Route
                  path="edit/:id"
                  element={
                    <Suspense fallback={<PageLoading />}>
                      <UpdateNews />
                    </Suspense>
                  }
                />
              </Routes>
            </AdminLayout>
          }
        />
        <Route
          path="/news/:id"
          element={
            <DashboardLayout>
              <Suspense fallback={<PageLoading />}>
                <SingleNews />
              </Suspense>
            </DashboardLayout>
          }
        />
      </Routes>
    );
  }

  return (
    <DashboardLayout>
      <Routes>
        <Route
          path={PATH.main}
          element={
            <Suspense fallback={<PageLoading />}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path={PATH.singleNews}
          element={
            <Suspense fallback={<PageLoading />}>
              <SingleNews />
            </Suspense>
          }
        />
      </Routes>
    </DashboardLayout>
  );
};

export default DashboardRoutes;
