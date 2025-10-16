import { ContactType, Nationality, Sex } from "../app/enum";

const API = "http://localhost:3000/aluno"

export interface CreateUserDto {
    name: string;
    birthDate: Date;
    sex: Sex;
    nationality: Nationality;
    contacts: [
        type: ContactType,
        value: string,
        id?: number,
    ]
    cpf: string
}

export interface UpdateUserDto {
    id: number
    name: string;
    birthDate: Date;
    sex: Sex;
    nationality: Nationality;
    contacts: {
        id?: number,
        type: ContactType,
        value: string
    }
    cpf: string
}

export interface CreateStudentDto {
    id?: string
    name: string;
    birthDate: string;
    sex: Sex;
    nationality: Nationality;
    contacts: [
        type: ContactType,
        value: string,
        id?: number,
    ]
    cpf: string
}
export async function createStudent(data: CreateStudentDto) {
    try {
        const res = await fetch(API, {
            method: "POST", headers: {
                'content-type': 'application/json'
            }, body: JSON.stringify(data)
        })
        await res.json()
    } catch (e) {
        console.log(e)
    }
}

export async function getDetailsStudent(id: number | string) {
    try {
        const res = await fetch(API + `/${id}`, {
            method: "GET",
        })
        const data = await res.json()
        return data
    } catch (e) {
        console.log(e)
    }
}

export async function patchStudent(data: CreateStudentDto, id: number | string) {
    try {
        const res = await fetch(API + `/${id}`, {
            method: "PATCH", headers: {
                'content-type': 'application/json'
            }, body: JSON.stringify(data)
        })
        await res.json()
    } catch (e) {
        console.log(e)
    }
}

export async function getStudents() {
    try {
        const res = await fetch(API, { method: "GET" })
        const data = await res.json()
        return data
    } catch (e) {
        console.log(e)
    }
}

export async function destroyStudent(id: number | string) {
    try {
        const res = await fetch(API + `/${id}`, { method: "DELETE" })
        const data = await res.json()
        return data
    } catch (e) {
        console.log(e)
    }
}