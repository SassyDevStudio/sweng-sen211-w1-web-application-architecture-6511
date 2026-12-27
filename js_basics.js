const courseCode = "SEN211";
const level = 200;
const isCore = true;

const students = [
  { id: 1, matricNo: "2024/1/90101SE", name: "Amina Bello", score: 78 },
  { id: 2, matricNo: "2024/1/90102SE", name: "Chinedu Okafor", score: 64 },
  { id: 3, matricNo: "2024/1/90103SE", name: "Ibrahim Musa", score: 48 },
  { id: 4, matricNo: "2024/1/90104SE", name: "Fatima Yusuf", score: 85 },
  { id: 5, matricNo: "2024/1/90105SE", name: "David Okoro", score: 42 }
];

function computeGrade(score) {
  if (score >= 70) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  if (score >= 45) return "D";
  return "F";
}

function evaluateClass(records) {
  const total = records.reduce((sum, student) => sum + student.score, 0);
  const averageScore = total / records.length;

  const gradedStudents = records.map(student => ({
    ...student,
    grade: computeGrade(student.score)
  }));

  return {
    averageScore: Number(averageScore.toFixed(2)),
    gradedStudents
  };
}

const result = evaluateClass(students);

console.log(`COURSE: ${courseCode}`);
console.log(`LEVEL: ${level}`);
console.log(`CORE COURSE: ${isCore}`);
console.log(`CLASS AVERAGE: ${result.averageScore}`);
console.log("\nSTUDENT GRADE REPORT");

result.gradedStudents.forEach(student => {
  console.log(`${student.name} | ${student.matricNo} | ${student.score} | Grade: ${student.grade}`);
});
