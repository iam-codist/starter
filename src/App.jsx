import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import FunctionLifecycleDemo from "./components/FunctionLifecycleDemo";
import UserDirectory from "./components/UserDirectory";

const initialStudents = [
  {
    name: "Arun",
    department: "ECE",
    rollNumber: 101,
    marks: 85,
    isPresent: true,
  },
  {
    name: "Priya",
    department: "CSE",
    rollNumber: 102,
    marks: 92,
    isPresent: false,
  },
  {
    name: "Rahul",
    department: "IT",
    rollNumber: 103,
    marks: 42,
    isPresent: false,
  },
];

function App() {
  // Array state
  const [students, setStudents] = useState(initialStudents);

  // String state
  const [search, setSearch] = useState("");

  // Boolean state
  const [showForm, setShowForm] = useState(false);

  // Null or object state
  const [editingStudent, setEditingStudent] = useState(null);

  // String state
  const [departmentFilter, setDepartmentFilter] = useState("ALL");

  // CREATE
  function addStudent(student) {
    setStudents((prev) => [...prev, student]);
  }

  // UPDATE
  function updateStudent(rollNumber, changes) {
    setStudents((prev) =>
      prev.map((student) =>
        student.rollNumber === rollNumber
          ? { ...student, ...changes }
          : student,
      ),
    );
  }

  // DELETE
  function deleteStudent(rollNumber) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmed) return;

    setStudents((prev) =>
      prev.filter((student) => student.rollNumber !== rollNumber),
    );

    if (editingStudent?.rollNumber === rollNumber) {
      closeForm();
    }
  }

  // Open registration form
  function openAddForm() {
    setEditingStudent(null);
    setShowForm(true);
  }

  // Open edit form
  function openEditForm(student) {
    setEditingStudent(student);
    setShowForm(true);
  }

  // Close form
  function closeForm() {
    setShowForm(false);
    setEditingStudent(null);
  }

  // Handle both create and update
  function saveStudent(student) {
    if (editingStudent !== null) {
      updateStudent(editingStudent.rollNumber, student);
    } else {
      addStudent(student);
    }

    closeForm();
  }

  // Reset application
  function resetDashboard() {
    setStudents(initialStudents);
    setSearch("");
    setDepartmentFilter("ALL");
    closeForm();
  }

  // Derived state: search and filter
  const filteredStudents = students.filter((student) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      student.name.toLowerCase().includes(query) ||
      student.department.toLowerCase().includes(query) ||
      String(student.rollNumber).includes(query);

    const matchesDepartment =
      departmentFilter === "ALL" || student.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header />

      <main className="max-w-7xl w-full mx-auto p-6 space-y-6 flex-1">
        <FunctionLifecycleDemo />
        <UserDirectory />
      </main>

      <Footer />
    </div>
  );
}

export default App;
