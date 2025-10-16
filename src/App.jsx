import { BrowserRouter as Router, Routes, Route } from "react-router";
import StudentsPage from "./pages/StudentsPage";
import AddStudentPage from "./pages/AddStudentPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudentsPage />} />
        <Route path="/addStudents" element={<AddStudentPage />} />
      </Routes>
    </Router>
  );
}
