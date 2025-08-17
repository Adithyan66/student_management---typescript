
// src/di/types.ts
// Dependency Injection identifier tokens
const TYPES = {
    StudentRepository: Symbol.for("StudentRepository"),
    StudentService: Symbol.for("StudentService"),
    StudentController: Symbol.for("StudentController"),
};

export default TYPES;