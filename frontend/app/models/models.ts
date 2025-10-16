import { ContactType, Nationality, Sex } from "../enum";

export interface Student {
    id: number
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


export interface Endereco {
    id: number
    cep: string
    logradouro: string
    numero: string
    bairro: string
    municipio: string
    uf: string
}

export interface Contatos {
    id: number
    email: string
    telefones: string[]
}