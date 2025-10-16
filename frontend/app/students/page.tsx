"use client"
import ManageStudentModal from "../../components/ManageStudentModal";
import { Delete, Edit, PersonAdd, Search, Visibility } from "@mui/icons-material";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { getStudents, destroyStudent } from "../../apis/students.api";
import { ContactType, Nationality, Sex } from "../enum";

export default function Students() {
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
        console.log(students)
        const filtered = students.filter(student => {
            return student.name.toLowerCase().includes(search.toLowerCase()) || student.cpf.toLowerCase().includes(search.toLowerCase())
        })
        setFilteredStudents(filtered)
    }, [search])

    return (
        <div className="mt-4 w-full">
            <div className="flex justify-between pr-16 mb-16">
                <div>
                    <h1 className="text-3xl font-bold text-gray-700">Consultar alunos</h1>
                    <span className="text-lg font-bold text-gray-400 mb-2">Acompanhe ou edite as informações</span>
                </div>

                <Button onClick={handleOpenAddModal}>
                    <PersonAdd className="mr-2"></PersonAdd>
                    Adicionar
                </Button>
            </div>


            <div className="flex justify-end mx-4">
                <div className="flex align-middle items-center gap-4">
                    <Search />
                    <TextField
                        required
                        id="search"
                        value={search}
                        onChange={handleSetSearch}
                        label="Buscar"
                    />
                </div>

            </div>

            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Nome do aluno</TableCell>
                            <TableCell>CPF</TableCell>
                            <TableCell>Contato</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Ações</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredStudents?.map((student) => (
                            <TableRow
                                key={student.id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {student.name}
                                </TableCell>
                                <TableCell component="th" scope="row">
                                    {student.cpf}
                                </TableCell>

                                <TableCell component="th" scope="row">
                                    {student.contacts.filter(contact => contact.type === ContactType.PHONE)[0]?.value}
                                </TableCell>

                                <TableCell component="th" scope="row">
                                    {student.contacts.filter(contact => contact.type === ContactType.EMAIL)[0]?.value}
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