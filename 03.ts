const name: string = "Ali";
let age: number = 25;
let active: boolean = true;
let x : string | null = null;

const scores: number[] = [80,75]


interface Student {
    id: number;
    name: string;
    score: number;
}


type StudentCreate = Omit<Student, "id">;
type Grade = "A" | "B" | "C"  | "F";

const BASE_URL = "http://localhost:8000";

// getGrade 
const getGrade = (score: number): Grade => {
    if (score >= 86) return "A";
    if (score >= 71) return "B";
    if (score >= 56) return "C";
    return "F";

};

// getStudents
const getStudents = async(): Promise<Student[]> => {
    const res = await fetch(`${BASE_URL}/students`);
    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as Student[];
};

// createStudent
const createStudent = async(data:StudentCreate): Promise<Student> => {
    const res = await fetch(`${BASE_URL}/students`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as Student;
};

// getStudent
const getStudent = async(id:number, delay = 0): Promise<Student | null> => {
    try {
        const res = await fetch(`${BASE_URL}/students/${id}?delay=${delay}`);   
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
        return (await res.json()) as Student;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("Xato:", message);
        return null;
    }
};

// use of the functions
const students = await getStudents();
for (const student of students) {
    console.log(`${student.name}, ${student.score} - ${getGrade(student.score)}`);
}

const created = await createStudent({ name: "Olim", score: 91 });
console.log(`Created student: ${created.name}, ${created.score} - ${getGrade(created.score)}`);

const one = await getStudent(1);
if (one) {
    console.log(`Student 1: ${one.name}, ${one.score} - ${getGrade(one.score)}`);
}
const missing = await getStudent(999);
console.log("999:", missing?.name ?? "topilmadi");

const results = await Promise.all([1, 2, 3].map((id) => getStudent(id)));
const names = results
  .filter((s): s is Student => s !== null)
  .map((s) => s.name);
console.log(names);
