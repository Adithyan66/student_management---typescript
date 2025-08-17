
// // src/dtos/StudentResponseDTO.ts
// export interface StudentResponseDTO {
//     id: string;
//     firstName: string;
//     lastName: string;
//     email: string;
//     age?: number;
//     enrolledDate: Date;
//     createdAt: Date;
//     updatedAt: Date;
// }

import { StudentCreateDTO } from "./StudentCreateDTO";


// src/dtos/StudentResponseDTO.ts
export interface StudentResponseDTO extends StudentCreateDTO {
    id: string;
    createdAt: string;
    updatedAt: string;
}
