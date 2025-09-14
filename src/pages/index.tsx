import { lazy } from "react";
import LoginHome from "./auth/Home";
import Home from "./dashboard/Home";
import SingleNews from "./dashboard/SingleNews";
import AdminNews from "./dashboard/AdminNews";
import NewsCreate from "./dashboard/NewsCreate";
import UpdateNews from "./dashboard/UpdateNews";
const Login = lazy(
  () =>
    new Promise((resolve: any) => {
      return setTimeout(() => resolve(import("./auth/Login")), 1800);
    })
);

export {
  Login,
  UpdateNews,
  NewsCreate,
  AdminNews,
  SingleNews,
  Home,
  LoginHome,
};
