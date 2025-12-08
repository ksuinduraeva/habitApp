import type { JSX } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HabitsListPage from "./pages/HabitsListPage/ui/HabitsListPage.tsx";
import HabitDetails from "./pages/HabitDetails/ui/HabitDetails.tsx";

export default function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<HabitsListPage />} />
      <Route path="/habit/:id" element={<HabitDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
