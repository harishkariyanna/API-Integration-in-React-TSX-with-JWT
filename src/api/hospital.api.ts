import { http as httpClient } from './http'
import type { GetDoctor, CreateDoctorDto, UpdateDoctorDto } from '../../types/hospital'

// Doctor API
export async function getDoctors(): Promise<GetDoctor[]> {
    const { data } = await httpClient.get<GetDoctor[]>('/Doctor')
    return data
}

export async function createDoctor(doctor: CreateDoctorDto): Promise<GetDoctor> {
    const { data } = await httpClient.post<GetDoctor>('/Doctor', doctor)
    return data
}

export async function updateDoctor(id: string, doctor: UpdateDoctorDto): Promise<GetDoctor> {
    const { data } = await httpClient.put<GetDoctor>(`/Doctor/${id}`, doctor)
    return data
}

export async function deleteDoctor(id: string): Promise<void> {
    await httpClient.delete(`/Doctor/${id}`)
}