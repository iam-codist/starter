import { useState } from "react";
import Card from "./Card";

const initialForm = {
  name: "",
  department: "CSE",
  rollNumber: "",
  marks: "",
  isPresent: false,
};

function StudentForm({ student, students, onSave, onCancel }) {
  // Object state
  const [form, setForm] = useState(
    student ? { ...student } : { ...initialForm },
  );

  // String state
  const [error, setError] = useState("");

  // Derived boolean
  const isEditing = student !== null;

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const rollNumber = Number(form.rollNumber);
    const marks = Number(form.marks);

    // Name validation
    if (!form.name.trim()) {
      setError("Student name is required");
      return;
    }

    // Roll number validation
    if (
      form.rollNumber === "" ||
      !Number.isInteger(rollNumber) ||
      rollNumber <= 0
    ) {
      setError("Enter a valid roll number");
      return;
    }

    // Marks validation
    if (
      form.marks === "" ||
      !Number.isFinite(marks) ||
      marks < 0 ||
      marks > 100
    ) {
      setError("Marks must be between 0 and 100");
      return;
    }

    // Duplicate validation
    const duplicate = students.some((item) => item.rollNumber === rollNumber);

    if (!isEditing && duplicate) {
      setError("Roll number already exists");
      return;
    }

    const updatedStudent = {
      ...form,
      name: form.name.trim(),
      rollNumber,
      marks,
    };

    setError("");
    onSave(updatedStudent);
  }

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">
        {isEditing ? "Edit Student" : "Register Student"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="studentName" className="block mb-1 font-medium">
              Student Name
            </label>

            <input
              id="studentName"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg p-3"
            />
          </div>

          <div>
            <label htmlFor="rollNumber" className="block mb-1 font-medium">
              Roll Number
            </label>

            <input
              id="rollNumber"
              type="number"
              name="rollNumber"
              value={form.rollNumber}
              onChange={handleChange}
              disabled={isEditing}
              className="w-full border border-slate-300 rounded-lg p-3 disabled:bg-slate-100"
            />
          </div>

          <div>
            <label htmlFor="department" className="block mb-1 font-medium">
              Department
            </label>

            <select
              id="department"
              name="department"
              value={form.department}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg p-3"
            >
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="BME">Biomedical</option>
              <option value="MECH">Mechanical</option>
            </select>
          </div>

          <div>
            <label htmlFor="marks" className="block mb-1 font-medium">
              Marks
            </label>

            <input
              id="marks"
              type="number"
              name="marks"
              min="0"
              max="100"
              value={form.marks}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg p-3"
            />
          </div>
        </div>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isPresent"
            checked={form.isPresent}
            onChange={handleChange}
          />
          Mark as Present
        </label>

        {error && (
          <p role="alert" className="bg-red-100 text-red-700 p-3 rounded-lg">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            {isEditing ? "Save Changes" : "Register Student"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="bg-slate-200 px-5 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </Card>
  );
}

export default StudentForm;
