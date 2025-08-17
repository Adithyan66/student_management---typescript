


// src/controllers/StudentController.ts
import { Request, Response, NextFunction } from "express";
import { inject, injectable } from "inversify";
import TYPES from "../di/types";
import { IStudentService } from "../services/StudentService";
import { catchAsync } from "../utils/catchAsync";
import { StudentCreateDTO } from "../dtos/StudentCreateDTO";
import { StudentUpdateDTO } from "../dtos/StudentUpdateDTO";
// import { log } from "console";

@injectable()
export class StudentController {
    constructor(
        @inject(TYPES.StudentService)
        private studentService: IStudentService
    ) { }

    createStudent = catchAsync(async (req: Request, res: Response) => {
        const dto: StudentCreateDTO = req.body;
        const student = await this.studentService.createStudent(dto);
        res.status(201).json(student);
    });

    getAllStudents = catchAsync(async (_req: Request, res: Response) => {
        const students = await this.studentService.getAllStudents();
        res.json(students);
    });

    getStudentById = catchAsync(async (req: Request, res: Response) => {
        const { id } = req.params;
        const student = await this.studentService.getStudentById(id);
        res.json(student);
    });

    updateStudent = catchAsync(async (req: Request, res: Response) => {
        const { id } = req.params;
        const dto: StudentUpdateDTO = req.body;
        const student = await this.studentService.updateStudent(id, dto);
        res.json(student);
    });

    deleteStudent = catchAsync(async (req: Request, res: Response) => {
        const { id } = req.params;
        await this.studentService.deleteStudent(id);
        res.status(204).send();
    });
}
