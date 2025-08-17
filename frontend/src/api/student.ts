

import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api/students";

export function getStudents() {
    return axios.get(BASE);
}
export function getStudent(id: string) {
    return axios.get(`${BASE}/${id}`);
}
export function createStudent(data: any) {
    return axios.post(BASE, data);
}
export function updateStudent(id: string, data: any) {
    return axios.put(`${BASE}/${id}`, data);
}
export function deleteStudent(id: string) {
    return axios.delete(`${BASE}/${id}`);
}
