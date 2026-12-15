import { useState } from "react";

interface Student {
  id: number;
  name: string;
  score: number;
}

type Grade = "A" | "B" | "C" | "F";

const getGrade = (score: number): Grade => {
  if (score >= 86) return "A";
  if (score >= 71) return "B";
  if (score >= 56) return "C";
  return "F";
};

const gradeColors: Record<Grade, string> = {
  A: "bg-green-100 text-green-700",
  B: "bg-blue-100 text-blue-700",
  C: "bg-yellow-100 text-yellow-700",
  F: "bg-red-100 text-red-700",
};

interface StudentCardProps {
  student: Student;
}

function StudentCard({ student }: StudentCardProps) {
  const grade = getGrade(student.score);
  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">{student.name}</h2>
        <span className={`rounded-full px-3 py-1 text-sm font-medium ${gradeColors[grade]}`}>
          {grade}
        </span>
      </div>
      <p className="mt-2 text-gray-500">Ball: {student.score}</p>
    </div>
  );
}

const initialStudents: Student[] = [
  { id: 1, name: "Ali", score: 80 },
  { id: 2, name: "Vali", score: 75 },
  { id: 3, name: "Hasan", score: 40 },
  { id: 4, name: "Husan", score: 92 },
];

export default function StudentsPage() {
  const [students] = useState<Student[]>(initialStudents);
  const [count, setCount] = useState(0);

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="text-3xl font-bold text-gray-900">Talabalar</h1>

      <button
        onClick={() => setCount(count + 1)}
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Bosildi: {count}
      </button>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </main>
  );
}