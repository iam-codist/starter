import { useState } from "react";
import Card from "./Card";

function StudentProfile({ student, onUpdate, onEdit, onDelete }) {
  const { name, department, rollNumber, marks, isPresent } = student;

  // Boolean state
  const [showDetails, setShowDetails] = useState(false);

  // Derived values
  const isPassed = marks >= 50;

  function increaseMarks() {
    onUpdate(rollNumber, {
      marks: Math.min(marks + 1, 100),
    });
  }

  function decreaseMarks() {
    onUpdate(rollNumber, {
      marks: Math.max(marks - 1, 0),
    });
  }

  function toggleAttendance() {
    onUpdate(rollNumber, {
      isPresent: !isPresent,
    });
  }

  function toggleDetails() {
    setShowDetails((prev) => !prev);
  }

  return (
    <Card>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">{name}</h2>

            <p className="text-sm text-slate-500">Roll Number: {rollNumber}</p>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              isPassed
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {isPassed ? "PASS" : "FAIL"}
          </span>
        </div>

        <p>
          Department:{" "}
          <span
            className={`font-semibold ${
              department === "CSE"
                ? "text-blue-500"
                : department === "ECE"
                  ? "text-green-500"
                  : "text-slate-500"
            }`}
          >
            {department}
          </span>
        </p>

        {/* Number value */}

        <div className="flex items-center justify-between">
          <p className="text-3xl font-bold">
            {marks}
            <span className="text-sm text-slate-400">/100</span>
          </p>

          <div className="flex gap-2">
            <button
              onClick={decreaseMarks}
              disabled={marks === 0}
              className="bg-red-600 text-white px-4 py-2 rounded-lg disabled:opacity-40"
            >
              -1
            </button>

            <button
              onClick={increaseMarks}
              disabled={marks === 100}
              className="bg-green-600 text-white px-4 py-2 rounded-lg disabled:opacity-40"
            >
              +1
            </button>
          </div>
        </div>

        {/* Dynamic progress bar */}

        <progress
          value={marks}
          max={100}
          className="w-full h-3 accent-blue-600"
        />

        {/* Boolean value */}

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isPresent}
            onChange={toggleAttendance}
            className="w-4 h-4 accent-green-600"
          />

          <span>{isPresent ? "Present" : "Absent"}</span>
        </label>

        {/* Event handling and function props */}

        <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4">
          <button
            onClick={toggleDetails}
            className="bg-slate-200 px-3 py-2 rounded-lg"
          >
            {showDetails ? "Hide Details" : "View Details"}
          </button>

          <button
            onClick={() => onEdit(student)}
            className="bg-blue-600 text-white px-3 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(rollNumber)}
            className="bg-red-600 text-white px-3 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>

        {/* Conditional rendering */}

        {showDetails && (
          <div className="bg-slate-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Student Information</h3>

            <pre className="text-xs overflow-auto">
              {JSON.stringify(student, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </Card>
  );
}

export default StudentProfile;
