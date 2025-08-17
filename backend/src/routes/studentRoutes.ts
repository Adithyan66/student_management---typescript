

// // src/routes/studentRoutes.ts
// import { Router } from "express";
// import container from "../di/container";
// import { StudentController } from "../controllers/StudentController";
// import TYPES from "../di/types";

// // Resolve controller from DI container
// const controller = container.get<StudentController>(TYPES.StudentService as any);
// // Note: Bind StudentController if needed in container for direct resolution
// // or instantiate manually:
// // const controller = new StudentController(container.get(TYPES.StudentService));

// export const studentRouter = Router();

// studentRouter.post("/", controller.createStudent);
// studentRouter.get("/", controller.getAllStudents);
// studentRouter.get("/:id", controller.getStudentById);
// studentRouter.put("/:id", controller.updateStudent);
// studentRouter.delete("/:id", controller.deleteStudent);



import container from "../di/container";
import TYPES from "../di/types";
import { StudentController } from "../controllers/StudentController";
import { Router } from "express";

const controller = container.get<StudentController>(TYPES.StudentController);

export const studentRouter = Router();

studentRouter.post("/", controller.createStudent);
studentRouter.get("/", controller.getAllStudents);
studentRouter.get("/:id", controller.getStudentById);
studentRouter.put("/:id", controller.updateStudent);
studentRouter.delete("/:id", controller.deleteStudent);
