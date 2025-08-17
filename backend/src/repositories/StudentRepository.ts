
import { injectable } from "inversify";

// src/repositories/StudentRepository.ts
import { IStudent, StudentModel } from "../models/Student";
import { StudentCreateDTO } from "../dtos/StudentCreateDTO";
import { StudentUpdateDTO } from "../dtos/StudentUpdateDTO";

// Repository interface defines CRUD operations
export interface IStudentRepository {
    create(dto: StudentCreateDTO): Promise<IStudent>;
    findAll(): Promise<IStudent[]>;
    findById(id: string): Promise<IStudent | null>;
    update(id: string, dto: StudentUpdateDTO): Promise<IStudent | null>;
    delete(id: string): Promise<IStudent | null>;
}

// Concrete implementation using Mongoose
injectable()
export class StudentRepository implements IStudentRepository {
    async create(dto: StudentCreateDTO): Promise<IStudent> {
        const student = new StudentModel(dto);
        return student.save();
    }

    async findAll(): Promise<IStudent[]> {
        return StudentModel.find().exec();
    }

    async findById(id: string): Promise<IStudent | null> {
        return StudentModel.findById(id).exec();
    }

    async update(id: string, dto: StudentUpdateDTO): Promise<IStudent | null> {
        return StudentModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    }

    async delete(id: string): Promise<IStudent | null> {
        return StudentModel.findByIdAndDelete(id).exec();
    }
}
