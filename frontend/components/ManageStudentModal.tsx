import { Box, Button, Dialog, DialogActions, DialogContent, MenuItem, Step, StepLabel, Stepper, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import 'dayjs/locale/pt-br';
import dayjs, { Dayjs } from "dayjs";
import { createStudent, CreateStudentDto, patchStudent } from "../apis/students.api"
import { Student } from "../app/models/models";
import { ContactType, Nationality, Sex } from "../app/enum";

interface ManageStudentModalProps {
    open: boolean
    onClose: any
    student?: Student | null
    onConfirm: any
}

export default function ManageStudentModal({
    open = false,
    onClose,
    student,
    onConfirm
}: ManageStudentModalProps) {
    const steps = ['Identificação', 'Endereço', 'Contato'];
    const sexes = [
        {
            value: "M",
            label: "Masculino"
        }, {
            value: "F",
            label: "Feminino"
        },
    ]
    const responsibleTypes = [
        {
            value: "Mãe",
            label: "Mãe"
        }, {
            value: "Pai",
            label: "Pai"
        },
        {
            value: "Avós",
            label: "Avós"
        },
    ]
    const states = [{
        label: "Brasileira",
        value: "Brasileira"
    },
    {
        label: "Estrangeira",
        value: "Estrangeira"
    },
    {
        label: "Brasileira-naturalizada",
        value: "Brasileira-naturalizada"
    }]
    const cities = [
        {
            label: "São Paulo",
            value: "São Paulo"
        },
        {
            label: "Ji-Paraná",
            value: "Ji-Paraná"
        },
        {
            label: "Rio de Janeiro",
            value: "Rio de Janeiro"
        }
    ]

    useEffect(() => {
        setActiveStep(0)
        setStudentName({
            data: student?.name ?? '',
            error: false,
            helperText: ''
        })

        setCpf({
            data: student?.cpf ?? '',
            error: false,
            helperText: ''
        })
    }, [student])

    const studentConfirmButton = student?.id ? 'Atualizar' : 'Criar'
    const [activeStep, setActiveStep] = useState(0);

    interface FormData<T> {
        data: T
        error: boolean
        helperText: string
    }
    const [phone, setPhone] = useState<FormData<string>>({
        data: '',
        error: false,
        helperText: ''
    })
    const [studentName, setStudentName] = useState<FormData<string>>({
        data: '',
        error: false,
        helperText: ''
    })

    const [contactEmail, setContactEmail] = useState<FormData<string>>({
        data: '',
        error: false,
        helperText: ''
    })

    const [cpf, setCpf] = useState<FormData<string>>({
        data: '',
        error: false,
        helperText: ''
    })

    interface FormDataArrayId<T> extends FormData<T> {
        id: number
    }
    const [phones, setPhones] = useState<Array<FormDataArrayId<string>>>([{
        id: 0,
        data: '1235678',
        error: false,
        helperText: ''
    }])

    const [birthDate] = useState<FormData<Dayjs>>({
        data: dayjs(),
        error: false,
        helperText: ''
    })
    const [sex, setSex] = useState('M')
    const [naturalidade, setState] = useState('Brasileira')

    function validateStudentName(data: FormData<string>) {
        let hasError = false
        if (data.data.length < 3) {
            setStudentName({
                ...data,
                error: true,
                helperText: "Nome precisa ter no mínimo 3 caracteres"
            })
            hasError = true
        } else {
            setStudentName({
                ...data,
                error: false,
                helperText: ''
            })
            hasError = false
        }
        return hasError
    }

    function validateCpf(data: FormData<string>) {
        let hasError = false
        if (data.data.length !== 14) {
            setCpf({
                ...data,
                error: true,
                helperText: "CPF precisa ser válido"
            })
            hasError = true
        } else {
            setCpf({
                ...data,
                error: false,
                helperText: ''
            })
            hasError = false
        }
        return hasError
    }


    function validateFirstStep() {
        let hasFailed = false
        const studentNameHasError = validateStudentName(studentName)
        const cpfError = validateCpf(cpf)
        hasFailed = studentNameHasError || cpfError
        return hasFailed
    }

    function validateThirdStep() {
        let hasFailed = false
        const contactEmailError = validateContactEmail(contactEmail)

        hasFailed = contactEmailError
        return hasFailed
    }

    const handleNext = () => {
        let hasError = validateThirdStep() || validateFirstStep()
        if (hasError) return;

        if (student?.id) {
            updateStudent()
        } else {
            saveStudent()
        }
    };

    async function updateStudent() {
        const data: CreateStudentDto = {
            name: studentName.data,
            cpf: cpf.data,
            sex: sex as Sex,
            birthDate: birthDate.data.toString(),
            nationality: naturalidade as Nationality,
            contacts: [{
                type: ContactType.EMAIL,
                value: "teste",
            }]
        }

        if (student) {
            await patchStudent(data, student.id)
            resetFields()
            onConfirm()
            onClose()
        }
    }

    async function saveStudent() {
        const data: CreateStudentDto = {
            name: studentName.data,
            cpf: cpf.data,
            sex: sex as Sex,
            birthDate: birthDate.data.toString(),
            nationality: naturalidade,
            contacts: [{
                type: ContactType.EMAIL,
                value: "teste",
            }]
        }

        await createStudent(data)
        resetFields()
        onConfirm()
        onClose()
    }

    function resetFields() {
        setStudentName({
            data: '',
            error: false,
            helperText: ''
        })
        setPhone({
            data: '',
            error: false,
            helperText: ''
        })

        setContactEmail({
            data: '',
            error: false,
            helperText: ''
        })
        setCpf({
            data: '',
            error: false,
            helperText: ''
        })

    }

    function parseToCpf(v: string) {
        v = v.replace(/\D/g, "")                    //Remove tudo o que não é dígito
        v = v.replace(/(\d{3})(\d)/, "$1.$2")       //Coloca um ponto entre o terceiro e o quarto dígitos
        v = v.replace(/(\d{3})(\d)/, "$1.$2")       //Coloca um ponto entre o terceiro e o quarto dígitos
        //de novo (para o segundo bloco de números)
        v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2") //Coloca um hífen entre o terceiro e o quarto dígitos
        return v
    }

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    function handleChangeStudentName(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setStudentName({
            ...studentName,
            data: e.target.value
        })

        validateStudentName({ ...studentName, data: e.target.value })
    }

    function handleChangeCpf(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const parsedCpf = parseToCpf(e.target.value)
        if (parsedCpf.length > 14) return
        setCpf({
            ...cpf,
            data: parsedCpf
        })

        validateCpf({ ...cpf, data: parsedCpf })
    }

    function handleChangeBirthDate(e: any) {
        console.log(e)
    }

    function handleErrorBirthDate(e: any) {
        console.log(e)
    }



    function validateContactEmail(data: FormData<string>) {
        let hasError = false
        if (data.data.length < 1) {
            setContactEmail({
                ...data,
                error: true,
                helperText: "Insira um e-mail válido"
            })
            hasError = true
        } else {
            setContactEmail({
                ...data,
                error: false,
                helperText: ''
            })
            hasError = false
        }
        return hasError
    }

    function handleChangeContactEmail(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setContactEmail({
            ...contactEmail,
            data: e.target.value
        })

        validateContactEmail({ ...contactEmail, data: e.target.value })
    }


    return (
        <Dialog open={open} onClose={onClose}>
            <DialogContent>
                <Box sx={{ width: '100%' }}>
                    <div className="mt-4">
                        <>
                            <div className="flex flex-col gap-4">
                                <TextField id="name" label="Nome" variant="outlined" value={studentName.data} error={studentName.error} helperText={studentName.helperText} onChange={e => handleChangeStudentName(e)} />

                                <TextField id="cpf" label="CPF" variant="outlined" value={cpf.data} error={cpf.error} helperText={cpf.helperText} onChange={e => handleChangeCpf(e)} />

                                <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                    adapterLocale="pt-br"
                                >
                                    <DatePicker onChange={handleChangeBirthDate} value={birthDate.data} disableFuture={true} onError={handleErrorBirthDate} slotProps={{
                                        textField: {
                                            helperText: birthDate.helperText,
                                        },
                                    }} />
                                </LocalizationProvider>
                                <TextField
                                    id="sexo"
                                    select
                                    label="Sexo"
                                    value={sex}
                                    onChange={(e) => setSex(e.target.value)}
                                >
                                    {sexes.map((option) => (
                                        <MenuItem key={option.value} value={option.value}>
                                            {option.label}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </div>
                        </>
                        <div className="flex flex-col gap-4">
                            <TextField
                                id="estado"
                                select
                                label="Naturalidade"
                                value={naturalidade}
                                onChange={(e) => setState(e.target.value)}
                            >
                                {states.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </div>
                        <div className="flex flex-col gap-4">
                            <TextField id="contact-email" label="E-mail para contato" variant="outlined" value={contactEmail.data} error={contactEmail.error} helperText={contactEmail.helperText} onChange={e => handleChangeContactEmail(e)} />
                        </div>
                    </div>
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancelar</Button>

                <React.Fragment>
                    <Button
                        color="inherit"
                        disabled={activeStep === 0}
                        onClick={handleBack}
                        sx={{ mr: 1 }}
                    >
                        Voltar
                    </Button>
                    <Button onClick={handleNext}>
                        {studentConfirmButton}
                    </Button>
                </React.Fragment>
            </DialogActions>
        </Dialog >
    );
}