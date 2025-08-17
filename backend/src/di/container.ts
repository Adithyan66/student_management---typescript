

// src/di/container.ts
import { Container } from "inversify";
import TYPES from "./types";
import { IStudentRepository, StudentRepository } from "../repositories/StudentRepository";
import { IStudentService, StudentService } from "../services/StudentService";
import { StudentController } from "../controllers/StudentController";


// Create a DI container
const container = new Container();

// Bind repository and service
container
    .bind<IStudentRepository>(TYPES.StudentRepository)
    .to(StudentRepository)
    .inSingletonScope();


container
    .bind<IStudentService>(TYPES.StudentService)
    .to(StudentService)
    .inSingletonScope();


container
    .bind<StudentController>(TYPES.StudentController)
    .to(StudentController)
    .inSingletonScope();

export default container;
