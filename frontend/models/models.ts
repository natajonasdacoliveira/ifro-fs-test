export interface Student {
    id: number
    nomeCompleto: string
    cpf: string
    sexo: string
    dataNascimento: string
    nomeResponsavel: string
    tipoResponsavel: string
    endereco: Endereco
    contatos: Contatos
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