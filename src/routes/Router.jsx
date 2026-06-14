import { BrowserRouter, Routes, Route }
from "react-router-dom";

import LoginPage from "../features/auth/LoginPage";

import HomePage from "../features/dashboard/HomePage";

import HabitacionesPage
from "../features/habitaciones/pages/HabitacionesPage";

import AppLayout
from "../components/layout/AppLayout";

import ProtectedRoute
from "./ProtectedRoute";

export default function Router() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<LoginPage />}
        />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >

          <Route
            path="/home"
            element={<HomePage />}
          />

          <Route
            path="/habitaciones"
            element={<HabitacionesPage />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}