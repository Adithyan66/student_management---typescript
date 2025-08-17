

// // src/services/StudentService.ts
// import { injectable, inject } from "inversify";
// import TYPES from "../di/types";
// import { IStudentRepository } from "../repositories/StudentRepository";
// import { StudentCreateDTO } from "../dtos/StudentCreateDTO";
// import { StudentUpdateDTO } from "../dtos/StudentUpdateDTO";
// import { StudentResponseDTO } from "../dtos/StudentResponseDTO";
// import { IStudent } from "../models/Student";

// // Service interface defines business operations
// export interface IStudentService {
//     createStudent(dto: StudentCreateDTO): Promise<StudentResponseDTO>;
//     getAllStudents(): Promise<StudentResponseDTO[]>;
//     getStudentById(id: string): Promise<StudentResponseDTO>;
//     updateStudent(id: string, dto: StudentUpdateDTO): Promise<StudentResponseDTO>;
//     deleteStudent(id: string): Promise<void>;
// }

// @injectable()
// export class StudentService implements IStudentService {
//     constructor(
//         @inject(TYPES.StudentRepository)
//         private studentRepo: IStudentRepository
//     ) { }

//     private toResponseDTO(student: IStudent): StudentResponseDTO {
//         const { _id, firstName, lastName, email, age, enrolledDate, createdAt, updatedAt } = student;
//         return {
//             id: _id.toString(),
//             firstName,
//             lastName,
//             email,
//             age,
//             enrolledDate,
//             createdAt,
//             updatedAt,
//         };
//     }

//     async createStudent(dto: StudentCreateDTO): Promise<StudentResponseDTO> {
//         console.log("hiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii");

//         const student = await this.studentRepo.create(dto);
//         return this.toResponseDTO(student);
//     }

//     async getAllStudents(): Promise<StudentResponseDTO[]> {
//         const students = await this.studentRepo.findAll();
//         return students.map(this.toResponseDTO);
//     }

//     async getStudentById(id: string): Promise<StudentResponseDTO> {
//         const student = await this.studentRepo.findById(id);
//         if (!student) {
//             throw { status: 404, message: "Student not found" };
//         }
//         return this.toResponseDTO(student);
//     }

//     async updateStudent(id: string, dto: StudentUpdateDTO): Promise<StudentResponseDTO> {
//         const updated = await this.studentRepo.update(id, dto);
//         if (!updated) {
//             throw { status: 404, message: "Student not found" };
//         }
//         return this.toResponseDTO(updated);
//     }

//     async deleteStudent(id: string): Promise<void> {
//         const deleted = await this.studentRepo.delete(id);
//         if (!deleted) {
//             throw { status: 404, message: "Student not found" };
//         }
//         return;
//     }
// }










// src/services/StudentService.ts
import { injectable, inject } from "inversify";
import TYPES from "../di/types";
import { IStudentRepository } from "../repositories/StudentRepository";
import { StudentCreateDTO } from "../dtos/StudentCreateDTO";
import { StudentUpdateDTO } from "../dtos/StudentUpdateDTO";
import { StudentResponseDTO } from "../dtos/StudentResponseDTO";
import { IStudent } from "../models/Student";

// Service interface defines business operations
export interface IStudentService {
    createStudent(dto: StudentCreateDTO): Promise<StudentResponseDTO>;
    getAllStudents(): Promise<StudentResponseDTO[]>;
    getStudentById(id: string): Promise<StudentResponseDTO>;
    updateStudent(id: string, dto: StudentUpdateDTO): Promise<StudentResponseDTO>;
    deleteStudent(id: string): Promise<void>;
}

@injectable()
export class StudentService implements IStudentService {
    constructor(
        @inject(TYPES.StudentRepository)
        private studentRepo: IStudentRepository
    ) { }

    /**
     * Map IStudent document to StudentResponseDTO including all fields
     */
    private toResponseDTO(student: IStudent): StudentResponseDTO {
        const {
            _id,
            firstName,
            lastName,
            email,
            courses,
            totalWeeks,
            currentWeek,
            weeksRemaining,
            personal,
            performance,
            imageUrl,
            status,
            createdAt,
            updatedAt,
        } = student;

        return {
            id: _id.toString(),
            firstName,
            lastName,
            email,
            courses,
            totalWeeks,
            currentWeek,
            weeksRemaining,
            personal,
            performance,
            imageUrl,
            status,
            createdAt,
            updatedAt,
        };
    }

    async createStudent(dto: StudentCreateDTO): Promise<StudentResponseDTO> {
        const student = await this.studentRepo.create(dto as any);
        return this.toResponseDTO(student);
    }

    async getAllStudents(): Promise<StudentResponseDTO[]> {
        const students = await this.studentRepo.findAll();
        return students.map((s) => this.toResponseDTO(s));
    }

    async getStudentById(id: string): Promise<StudentResponseDTO> {
        const student = await this.studentRepo.findById(id);
        if (!student) {
            throw { status: 404, message: "Student not found" };
        }
        return this.toResponseDTO(student);
    }

    async updateStudent(id: string, dto: StudentUpdateDTO): Promise<StudentResponseDTO> {
        const updated = await this.studentRepo.update(id, dto as any);
        if (!updated) {
            throw { status: 404, message: "Student not found" };
        }
        return this.toResponseDTO(updated);
    }

    async deleteStudent(id: string): Promise<void> {
        const deleted = await this.studentRepo.delete(id);
        if (!deleted) {
            throw { status: 404, message: "Student not found" };
        }
    }
}
