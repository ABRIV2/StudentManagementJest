
const {
  addStudent,
  getStudentById,
  calculateAverage,
  fetchStudent
} = require("../src/studentManager");

const notifications = require("../src/notification");

afterEach(() => {
  jest.restoreAllMocks();
});

describe("Student Management System", () => {
  test("adds a student", () => {
    const students = [];
    const student = { id: 1, name: "Abebe" };

    jest.spyOn(notifications, "sendNotification")
      .mockImplementation(() => {});

    expect(addStudent(students, student)).toEqual(student);
    expect(students).toContainEqual(student);
  });

  test("finds a student by ID", () => {
    const students = [{ id: 1, name: "Abebe" }];

    expect(getStudentById(students, 1))
      .toEqual({ id: 1, name: "Abebe" });
  });

  test("returns null when student is not found", () => {
    expect(getStudentById([], 5)).toBeNull();
  });

  test("calculates average marks", () => {
    expect(calculateAverage([80, 90, 100])).toBe(90);
  });

  test("rejects duplicate student IDs", () => {
    const students = [{ id: 1, name: "Abebe" }];

    expect(() =>
      addStudent(students, { id: 1, name: "Bekele" })
    ).toThrow("Student already exists");
  });

  test("rejects missing student information", () => {
    expect(() => addStudent([], { id: 1 }))
      .toThrow("Student ID and name are required");
  });

  test("rejects an empty marks list", () => {
    expect(() => calculateAverage([]))
      .toThrow("At least one mark is required");
  });

  test("rejects marks outside the allowed range", () => {
    expect(() => calculateAverage([80, 120]))
      .toThrow("Marks must be numbers between 0 and 100");
  });

  test("sends a notification when a student is added", () => {
    const spy = jest.spyOn(notifications, "sendNotification")
      .mockImplementation(() => {});

    addStudent([], { id: 2, name: "Hana" });

    expect(spy).toHaveBeenCalledWith("Hana");
  });

  test("sends the correct notification message", () => {
    const consoleSpy = jest.spyOn(console, "log")
      .mockImplementation(() => {});

    notifications.sendNotification("Abebe");

    expect(consoleSpy).toHaveBeenCalledWith(
      "Student Abebe has been added."
    );
  });

  test("fetches a student asynchronously", async () => {
    const student = { id: 3, name: "Dawit" };

    const api = {
      getStudent: jest.fn().mockResolvedValue(student)
    };

    await expect(fetchStudent(3, api)).resolves.toEqual(student);
    expect(api.getStudent).toHaveBeenCalledWith(3);
  });

  test("handles asynchronous failure", async () => {
    const api = {
      getStudent: jest.fn().mockRejectedValue(
        new Error("Network error")
      )
    };

    await expect(fetchStudent(4, api))
      .rejects.toThrow("Network error");
  });
});
