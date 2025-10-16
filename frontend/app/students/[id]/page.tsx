"use client"
import React, { useEffect, useState } from "react";
import { getDetailsStudent } from "../../../apis/students.api";
import { Student } from "../../models/models";

const StudentDetails = ({ params }: { params: { id: string } }) => {
    const { id } = params;
    const [student, setStudent] = useState<Student>();

    async function getStudent(id: string | number) {
        const res = await getDetailsStudent(id)
        setStudent(res)
        console.log(res)
    }
    const sexos = {
        'F': "Feminino",
        "M": "Masculino"
    }
    useEffect(() => {
        getStudent(id)
    }, [id])

    return (
        <div className=" mt-4 mx-4">
            <h2 className="text-xl">
                Ver dados detalhados da criança
            </h2>

            <h3 className="text-lg mt-2">Identificação</h3>
            <div>Nome completo: {student?.nomeCompleto}</div>
            <div>CPF : {student?.cpf}</div>
            <div>Sexo: {sexos[student?.sexo as "M" | "F" ?? 'M']}</div>
            <div>Data de Nascimento: {student?.dataNascimento}</div>
            <div>Nome Responsável: {student?.nomeResponsavel}</div>
            <div>Tipo Responsável: {student?.tipoResponsavel}</div>

            <h3 className="text-lg mt-2">Dados Residenciais</h3>
            <div>CEP: {student?.endereco.cep}</div>
            <div>Logradouro: {student?.endereco.logradouro}</div>
            <div>Número: {student?.endereco.numero}</div>
            <div>Bairro: {student?.endereco.bairro}</div>
            <div>UF: {student?.endereco.uf}</div>
            <div>Município: {student?.endereco.municipio}</div>

            <h3 className="text-lg mt-2">Contato</h3>
            <div>E-mail: {student?.contatos.email}</div>
            Telefones:
            <div className="flex gap-2">
                {student?.contatos.telefones.map(tel => (
                    <div>{tel}</div>
                ))}
            </div>


        </div>
    );
};

export default StudentDetails;