"use client"
import { destroyStudent, getStudents } from "@/apis/students.api";
import ManageStudentModal from "@/components/ManageStudentModal";
import { Delete, Edit, PersonAdd, Visibility } from "@mui/icons-material";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
export default function Students() {
    // TODO
    const [manageStudentModalOpen, setManageStudentModalOpen] = useState(false)
    const router = useRouter();
    const [students, setStudents] = useState<Student[]>([])
    const [deleteOpen, setDeleteOpen] = useState(false)
    const [selectedDelete, setSelectedDelete] = useState<null | string | number>(null)
    const [selectedStudent, setSelectedStudent] = useState<Student | null>();
    const [filteredStudents, setFilteredStudents] = useState<Student[]>([])
    const [search, setSearch] = useState('')

    function handleDeleteClose() {
        setDeleteOpen(false)
        setSelectedDelete(null)
    }
    function handleDeleteConfirm() {
        handleDeleteClose()
        getStudentsData()
    }
    function openDeleteModal(id: string | number) {
        setSelectedDelete(id)
        setDeleteOpen(true)
    }

    useEffect(() => {
        getStudentsData()
    }, [])

    function handleOpenAddModal() {
        setManageStudentModalOpen(true)
    }

    function handleOpenEditModal(student: Student) {
        setSelectedStudent(student)
        setManageStudentModalOpen(true)
    }

    async function deleteStudent() {
        if (selectedDelete !== null) {
            await destroyStudent(selectedDelete)
            handleDeleteConfirm()
        }
    }

    interface Student {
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

    interface Endereco {
        id: number
        cep: string
        logradouro: string
        numero: string
        bairro: string
        municipio: string
        uf: string
    }

    interface Contatos {
        id: number
        email: string
        telefones: string[]
    }

    async function getStudentsData() {
        const res = await getStudents()
        setStudents(res as unknown as Student[])
        setFilteredStudents(res as unknown as Student[])
    }
    function onConfirmManageStudentModal() {
        getStudentsData()
    }

    function handleSetSearch(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setSearch(e.target.value)
    }

    useEffect(() => {
        const filtered = students.filter(student => {
            return student.nomeCompleto.toLowerCase().includes(search.toLowerCase()) || student.cpf.toLowerCase().includes(search.toLowerCase()) || student.nomeResponsavel.toLowerCase().includes(search.toLowerCase()) || student.contatos.email.toLowerCase().includes(search.toLowerCase())
        })
        setFilteredStudents(filtered)
    }, [search])

    return (
        <div className="mt-4">
            <div className="flex justify-between mx-4">
                <TextField
                    required
                    id="search"
                    value={search}
                    onChange={handleSetSearch}
                    label="Buscar"
                />

                <Button onClick={handleOpenAddModal}>
                    <PersonAdd className="mr-2"></PersonAdd>
                    Adicionar
                </Button>
            </div>

            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Nome da Criança</TableCell>
                            <TableCell>CPF</TableCell>
                            <TableCell>Nome do Responsável</TableCell>
                            <TableCell>E-mail</TableCell>
                            <TableCell>Ações</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredStudents.map((student) => (
                            <TableRow
                                key={student.id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {student.nomeCompleto}
                                </TableCell>
                                <TableCell component="th" scope="row">
                                    {student.cpf}
                                </TableCell>

                                <TableCell component="th" scope="row">
                                    {student.nomeResponsavel}
                                </TableCell>

                                <TableCell component="th" scope="row">
                                    {student.contatos.email}
                                </TableCell>

                                <TableCell component="th" scope="row">
                                    <IconButton onClick={() => router.push(`students/${student.id}`)}>
                                        <Visibility></Visibility>
                                    </IconButton>

                                    <IconButton onClick={() => handleOpenEditModal(student)}>
                                        <Edit></Edit>
                                    </IconButton>

                                    <IconButton onClick={() => openDeleteModal(student.id)}>
                                        <Delete></Delete>
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <ManageStudentModal open={manageStudentModalOpen} onClose={() => { setManageStudentModalOpen(false); setSelectedStudent(null) }} onConfirm={onConfirmManageStudentModal} student={selectedStudent}></ManageStudentModal>

            <Dialog open={deleteOpen} onClose={handleDeleteClose}>
                <DialogTitle>Deletar o aluno?</DialogTitle>
                <DialogContent>
                    Deseja deletar esse aluno? Essa ação não pode ser desfeita
                </DialogContent>
                <DialogActions>
                    <Button color="warning" onClick={deleteStudent}>Deletar</Button>
                    <Button color="inherit" onClick={handleDeleteClose}>Cancelar</Button>
                </DialogActions>
            </Dialog>
        </div >
    )
}