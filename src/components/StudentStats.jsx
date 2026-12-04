import Card from "./Card";

function StudentStats({ students }) {
  const total = students.length;

  const passed = students.filter((student) => student.marks >= 50).length;

  const failed = total - passed;

  const present = students.filter((student) => student.isPresent).length;

  const absent = total - present;

  const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);

  const average = total > 0 ? (totalMarks / total).toFixed(1) : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <Card>
        <p className="text-sm text-slate-500">Total Students</p>
        <h2 className="text-3xl font-bold text-blue-600">{total}</h2>
      </Card>

      <Card>
        <p className="text-sm text-slate-500">Passed</p>
        <h2 className="text-3xl font-bold text-green-600">{passed}</h2>
      </Card>

      <Card>
        <p className="text-sm text-slate-500">Failed</p>
        <h2 className="text-3xl font-bold text-red-600">{failed}</h2>
      </Card>

      <Card>
        <p className="text-sm text-slate-500">Present</p>
        <h2 className="text-3xl font-bold text-green-600">{present}</h2>
      </Card>

      <Card>
        <p className="text-sm text-slate-500">Absent</p>
        <h2 className="text-3xl font-bold text-orange-600">{absent}</h2>
      </Card>

      <Card>
        <p className="text-sm text-slate-500">Average Marks</p>
        <h2 className="text-3xl font-bold text-purple-600">{average}</h2>
      </Card>
    </div>
  );
}

export default StudentStats;
