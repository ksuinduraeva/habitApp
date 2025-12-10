import { Routes, Route, Navigate } from "react-router-dom";
import HabitsListPage from "./pages/HabitsListPage";
import HabitDetails from "./pages/HabitDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HabitsListPage />} />
      <Route path="/habit/:id" element={<HabitDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
