
// // src/models/Student.ts
// import { Schema, model, Document, Types } from "mongoose";

// // TypeScript interface for a Student document
// export interface IStudent extends Document<Types.ObjectId> {
//     firstName: string;
//     lastName: string;
//     email: string;
//     age?: number;
//     enrolledDate: Date;
//     createdAt: Date
//     updatedAt: Date
// }

// // Mongoose schema definition
// const StudentSchema = new Schema<IStudent>(
//     {
//         firstName: { type: String, required: true },
//         lastName: { type: String, required: true },
//         email: { type: String, required: true, unique: true },
//         age: { type: Number },
//         enrolledDate: { type: Date, required: true },
//     },
//     {
//         timestamps: true,
//     }
// );

// // Export the model
// export const StudentModel = model<IStudent>("Student", StudentSchema);





// src/models/Student.ts
import { Schema, model, Document, Types } from "mongoose";

interface Address {
    street: string;
    city: string;
    state: string;
    zip: string;
}

interface Personal {
    dob: Date;
    gender: "Male" | "Female" | "Other";
    phone: string;
    address: Address;
}

interface PerformanceEntry {
    week: number;
    score: number;
    feedback: string;
    reviewer: string;
}

export interface IStudent extends Document<Types.ObjectId> {
    firstName: string;
    lastName: string;
    // email: string;
    courses: string[];
    totalWeeks: number;
    currentWeek: number;
    weeksRemaining: number;
    personal: Personal;
    performance: PerformanceEntry[];
    imageUrl?: string;
    status: "active" | "completed" | "dropped";
    createdAt: Date;
    updatedAt: Date;
}

const AddressSchema = new Schema<Address>({
    street: String,
    city: String,
    state: String,
    zip: String,
}, { _id: false });

const PersonalSchema = new Schema<Personal>({
    dob: { type: Date, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    phone: { type: String, required: true },
    address: { type: AddressSchema, required: true },
}, { _id: false });

const PerformanceSchema = new Schema<PerformanceEntry>({
    week: { type: Number, required: true },
    score: { type: Number, required: true },
    feedback: { type: String, required: true },
    reviewer: { type: String, required: true },
}, { _id: false });

const StudentSchema = new Schema<IStudent>({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    courses: [{ type: String, required: true }],
    totalWeeks: { type: Number, required: true },
    currentWeek: { type: Number, required: true },
    weeksRemaining: { type: Number, required: true },
    personal: { type: PersonalSchema, required: true },
    performance: [PerformanceSchema],
    imageUrl: { type: String },
    status: { type: String, enum: ["active", "completed", "inactive"], default: "active" },
}, {
    timestamps: true
});

export const StudentModel = model<IStudent>("Student", StudentSchema);
