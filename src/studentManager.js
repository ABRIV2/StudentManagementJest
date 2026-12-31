
const notifications = require("./notification");

function addStudent(students, student) {
  if (!student.id || !student.name) {
    throw new Error("Student ID and name are required");
  }

  if (students.some((s) => s.id === student.id)) {
    throw new Error("Student already exists");
  }

  students.push(student);
  notifications.sendNotification(student.name);

  return student;
}

function getStudentById(students, id) {
  return students.find((student) => student.id === id) || null;
}

function calculateAverage(marks) {
  if (marks.length === 0) {
    throw new Error("At least one mark is required");
  }

  if (
    marks.some(
      (mark) =>
        !Number.isFinite(mark) || mark < 0 || mark > 100
    )
  ) {
    throw new Error("Marks must be numbers between 0 and 100");
  }

  return marks.reduce((sum, mark) => sum + mark, 0) / marks.length;
}

async function fetchStudent(id, api) {
  return api.getStudent(id);
}

module.exports = {
  addStudent,
  getStudentById,
  calculateAverage,
  fetchStudent
};
