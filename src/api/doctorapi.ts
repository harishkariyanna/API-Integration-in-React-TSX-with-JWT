
import type { GetDocDto, CreateDoctorDto } from "../Doctor";
import { http } from "./http";

export async function GetDoctors():Promise<GetDocDto[]>{
    //const url = `${import.meta.env.VITE_API_BASE_URL}/Doctors`;

    // const{data}= await axios.get<GetDocDto[]>(url);
    const {data} = await http.get<GetDocDto[]>("/Doctor",);
    return data;
}

export async function PostDoctors(payload: CreateDoctorDto): Promise<GetDocDto> {
 // const url = `${import.meta.env.VITE_API_BASE_URL}/Doctors`;
  // const { data } = await axios.post<GetDocDto>(url, payload);
  const { data } = await http.post<GetDocDto>("/Doctor",payload);
  return data;
}

// doctorapi.ts
export async function UpdateDoctor(id: string, payload: GetDocDto): Promise<GetDocDto> {
  // Send JSON body (payload) to the specific resource URL
  const { data } = await http.put<GetDocDto>(`/Doctor/${encodeURIComponent(id)}`, payload);
  return data;
}



