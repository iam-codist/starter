import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentProfile from "./components/StudentProfile";
import StudentForm from "./components/StudentForm";
import StudentStats from "./components/StudentStats";
import Props from "./components/Props";
import AttendanceTimer from "./components/AttendanceTimer";
import WindowSizeDemo from "./components/WindowSizeDemo";
import ClassLifecycleDemo from "./ClassLifecycleDemo";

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
        {/* Statistics */}

        <StudentStats students={students} />

        {/* Search and filters */}

        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            aria-label="Search students"
            placeholder="Search students..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="flex-1 border border-slate-300 bg-white rounded-lg p-3"
          />

          <select
            aria-label="Filter by department"
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            className="border border-slate-300 bg-white rounded-lg p-3"
          >
            <option value="ALL">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="BME">Biomedical</option>
            <option value="MECH">Mechanical</option>
          </select>

          <button
            onClick={openAddForm}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            + Add Student
          </button>

          <button
            onClick={resetDashboard}
            className="bg-slate-200 px-5 py-3 rounded-lg"
          >
            Reset
          </button>
        </div>

        {/* Conditional form rendering */}

        {showForm && (
          <StudentForm
            key={editingStudent?.rollNumber ?? "new"}
            student={editingStudent}
            students={students}
            onSave={saveStudent}
            onCancel={closeForm}
          />
        )}

        {/* Student list */}

        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Student Profiles</h2>

          <p className="text-sm text-slate-500">
            Showing {filteredStudents.length} of {students.length}
          </p>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-slate-500">
            No students found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStudents.map((student) => (
              <StudentProfile
                key={student.rollNumber}
                student={student}
                onUpdate={updateStudent}
                onEdit={openEditForm}
                onDelete={deleteStudent}
              />
            ))}
          </div>
        )}
        <Props name="Arun" age={20} />
        <Props name="Babu" age={22} />
        <AttendanceTimer />
        <WindowSizeDemo />
        <ClassLifecycleDemo />
      </main>

      <Footer />
    </div>
  );
}

export default App;
