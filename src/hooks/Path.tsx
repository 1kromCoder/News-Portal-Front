import { Login, SingleNews } from "../pages";
import Home from "../pages/auth/Home";

export const PATH = {
  main: "/",
  login: "/login",
  singleNews: "/news/:id",
  news: "/admin",
  create: "/admin/create",
  edit: "/admin/edit/:id",
};

export const DashboardList = [
  {
    id: 1,
    path: PATH.main,
    element: <Home />,
  },

  {
    id: 2,
    path: PATH.login,
    element: <Login />,
  },
  {
    id: 3,
    path: PATH.singleNews,
    element: <SingleNews />,
  },
];
