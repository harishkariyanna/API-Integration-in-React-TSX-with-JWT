// Response types (from GET requests)
export type GetDoctor = {
    doctorId: string
    name: string
    specialization: string
    hospitalId: string
}

// Request types (for POST/PUT requests)
export type CreateDoctorDto = {
    name: string
    specialization: string
    hospitalId: string
}

export type UpdateDoctorDto = {
    name: string
    specialization: string
    hospitalId: string
}