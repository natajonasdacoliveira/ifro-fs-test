const API = "https://apidesafio.ahfwml.live/api/criancas"


export interface CreateStudentDto {
    nomeCompleto: string
    cpf: string
    sexo: string
    dataNascimento: string
    nomeResponsavel: string
    tipoResponsavel: string
    endereco: {
        cep: string
        logradouro: string
        numero: string
        bairro: string
        municipio: string
        uf: string
    }
    contatos: {
        email: string
        telefones: string[]
    }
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