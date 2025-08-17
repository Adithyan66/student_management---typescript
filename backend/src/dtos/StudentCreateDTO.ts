
// // src/dtos/StudentCreateDTO.ts
// export interface StudentCreateDTO {
//     firstName: string;
//     lastName: string;
//     email: string;
//     age?: number;
//     enrolledDate: Date;
// }



// src/dtos/StudentCreateDTO.ts
export interface AddressDTO {
    street: string;
    city: string;
    state: string;
    zip: string;
}

export interface PersonalDTO {
    dob: string;  // ISO date string
    gender: "Male" | "Female" | "Other";
    phone: string;
    address: AddressDTO;
}

export interface PerformanceDTO {
    week: number;
    score: number;
    feedback: string;
    reviewer: string;
}

export interface StudentCreateDTO {
    firstName: string;
    lastName: string;
    courses: string[];
    totalWeeks: number;
    currentWeek: number;
    weeksRemaining: number;
    personal: PersonalDTO;
    performance: PerformanceDTO[];
    imageUrl?: string;
    status?: "active" | "completed" | "dropped";
}
