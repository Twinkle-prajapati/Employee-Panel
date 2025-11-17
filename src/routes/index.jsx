import {BrowserRouter, Routes, Route } from "react-router-dom";

import Login from '../pages/Login';
import Employees from "../pages/Employees";
import AddEditEmployee from "../pages/AddEditEmployee";

import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./publicRoute";
import NotFound from "../NotFound";
import Register from "../pages/Register";

export default function AppRoutes() {
  return (
    <BrowserRouter>
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      <Route
        path="/employees"
        element={
          <PrivateRoute>
            <Employees />
          </PrivateRoute>
        }
      />
       <Route path="*" element={<NotFound />} />
    </Routes>
    </BrowserRouter>
  );
}
