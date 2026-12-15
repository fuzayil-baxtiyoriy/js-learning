// basic fetch example
// const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
// const user = await response.json();
// console.log(user.name, user.email);

// async function getUser(id) {
//     try {
//         const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
//         if (!res.ok) {
//             throw new Error(`HTTP error! status: ${res.status}`);
//         }
//         return await res.json();
//     }
//     catch (error) {
//         console.error('Error fetching user:', error);
//     }
// }


// const [u1, u2] = await Promise.all([getUser(2), getUser(3)]);
// console.log(u1, u2);

// Homwork
const BASE_URL = "http://localhost:8000"
const getGrade = (score) => {
  if (score >= 86) return "A";
  if (score >= 71) return "B";
  if (score >= 56) return "C";
  return "F";
};

// 1-vazifa
const res = await fetch(`${BASE_URL}/students`);
const students = await res.json();
for (const student of students) {
    const grade = getGrade(student.score);
    // console.log(`${student.name}, ${student.score} - ${grade}`);
}

// 2-vazifa
const newStudent = {name: "Olim", score: 91}; 

const postRes = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(newStudent)
});

const created = await postRes.json();
// console.log("Qo'shildi:", created);

// 3-vazifa
const getStudent = async (id, delay = 0) => {
  try {
    const res = await fetch(`${BASE_URL}/students/${id}?delay=${delay}`);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Xato:", error.message);
    return null;
  }
};

// console.log(await getStudent(1));
// console.log(await getStudent(999));

// 4-vazifa
const results = await Promise.all([getStudent(1), getStudent(2), getStudent(3)]);
const names = results.map(student => student.name);
// console.log(names);

// 5-vazifa
console.time("ketma-ket");
const s1 = await getStudent(1, 1);
const s2 = await getStudent(2, 1);
const s3 = await getStudent(3, 1);
console.timeEnd("ketma-ket");

console.time("parallel");
await Promise.all([1, 2, 3].map(id => getStudent(id, 1)));
console.timeEnd("parallel");

