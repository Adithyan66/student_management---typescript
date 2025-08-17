import { Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import StudentForm from "./pages/StudentForm";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/new" element={<StudentForm />} />
        <Route path="/edit/:id" element={<StudentForm />} />
      </Routes>
    </>
  );
}
