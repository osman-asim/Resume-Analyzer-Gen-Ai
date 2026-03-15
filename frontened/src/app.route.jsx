import { createBrowserRouter } from "react-router-dom";
import Register from './auth/Register'
import Login from './auth/Login'
import Logout from './auth/Logout'
import Home from "./interview/pages/Home";
import Interview from "./interview/pages/interview";


export const router = createBrowserRouter([
  { path: "/", element: <Register /> },
  { path: "/login", element: <Login /> },
  { path: "/logout", element: <Logout /> },
  { path: "/home", element: <Home /> },
  { path: "/interview/:interviewId", element: <Interview /> },
]);
