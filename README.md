copie o .env.example para o .env















Back-end: Conhecimento
 intermediário em linguagem
 de programação Javascript,
 Typescript, NestJs, API
 Rest, documentação com
 swagger, banco de dados
 (mysql), versionamento com
 git, docker, docker
 compose e servidores linux.
 Front-end: Conhecimento 
intermediário em HTML,
 CSS, Javascript, React,
 NextJs, versionamento com
 git e consumo de dados por
 API Rest.


































































Pular para o conteúdo
Você disse:
import { Box, Button, Dialog, DialogActions, DialogContent, MenuItem, Step, StepLabel, Stepper, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import 'dayjs/locale/pt-br';
import dayjs, { Dayjs } from "dayjs";
import { createStudent, CreateStudentDto, patchStudent } from "@/apis/students.api";
import { Student } from "@/models/models";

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
        label: "São Paulo",
        value: "São Paulo"
    },
    {
        label: "Rondônia",
        value: "Rondônia"
    },
    {
        label: "Rio de Janeiro",
        value: "Rio de Janeiro"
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
            data: student?.nomeCompleto ?? '',
            error: false,
            helperText: ''
        })

        setPhone({
            data: student?.contatos.telefones[0] ?? "",
            error: false, helperText: ""
        })
        setContactEmail({
            data: student?.contatos.email ?? '',
            error: false,
            helperText: ''
        })
        setNumber({
            data: +(student?.endereco.numero ?? 0),
            error: false,
            helperText: ''
        })
        setBairro({
            data: student?.endereco.bairro ?? '',
            error: false,
            helperText: ''
        })
        setCep({
            data: parseToCpf(student?.endereco.cep ?? ''),
            error: false,
            helperText: ''
        })
        setCpf({
            data: student?.cpf ?? '',
            error: false,
            helperText: ''
        })
        setResponsibleName({
            data: student?.nomeResponsavel ?? '',
            error: false,
            helperText: ''
        })
        setLogradouro({
            data: student?.endereco.logradouro ?? '',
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
    const [number, setNumber] = useState<FormData<number | null>>({
        data: null,
        error: false,
        helperText: ''
    })
    const [bairro, setBairro] = useState<FormData<string>>({
        data: '',
        error: false,
        helperText: ''
    })
    const [cep, setCep] = useState<FormData<string>>({
        data: '',
        error: false,
        helperText: ''
    })
    const [cpf, setCpf] = useState<FormData<string>>({
        data: '',
        error: false,
        helperText: ''
    })
    const [responsibleName, setResponsibleName] = useState<FormData<string>>({
        data: '',
        error: false,
        helperText: ''
    })
    const [logradouro, setLogradouro] = useState<FormData<string>>({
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
    const [responsibleType, setResponsibleType] = useState('Mãe')
    const [state, setState] = useState('Rondônia')
    const [city, setCity] = useState('Ji-Paraná')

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

    function validateResponsibleName(data: FormData<string>) {
        let hasError = false
        if (data.data.length < 3) {
            setResponsibleName({
                ...data,
                error: true,
                helperText: "Nome precisa ter no mínimo 3 caracteres"
            })
            hasError = true
        } else {
            setResponsibleName({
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
        const responsibleNameHasError = validateResponsibleName(responsibleName)
        const cpfError = validateCpf(cpf)
        hasFailed = studentNameHasError || responsibleNameHasError || cpfError
        return hasFailed
    }

    function validateSecondStep() {
        let hasFailed = false
        const logradouroError = validateLogradouro(logradouro)
        const cepError = validateCep(cep)
        const numberError = validateNumber(number)
        const bairroError = validateBairro(bairro)

        hasFailed = logradouroError || cepError || numberError || bairroError
        return hasFailed
    }

    function validateThirdStep() {
        let hasFailed = false
        const contactEmailError = validateContactEmail(contactEmail)
        const phoneError = validatePhone(phone)

        hasFailed = contactEmailError || phoneError
        return hasFailed
    }

    const finalStep = 2
    const handleNext = () => {
        let hasError = false
        if (activeStep === 0) {
            hasError = validateFirstStep()
        } else if (activeStep === 1) {
            hasError = validateSecondStep()
        } else if (activeStep === 2) {
            hasError = validateThirdStep()
        }
        if (hasError) return;

        if (activeStep !== finalStep) {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        } else {
            if (student?.id) {
                updateStudent()
            } else {
                saveStudent()
            }
        }
    };

    async function updateStudent() {
        const data: CreateStudentDto = {
            nomeCompleto: studentName.data,
            cpf: cpf.data,
            sexo: sex,
            dataNascimento: birthDate.data.toString(),
            nomeResponsavel: responsibleName.data,
            tipoResponsavel: responsibleType,
            endereco: {
                cep: cep.data,
                logradouro: logradouro.data,
                numero: number?.data?.toString() ?? '',
                bairro: bairro.data,
                municipio: city,
                uf: state
            },
            contatos: {
                email: contactEmail.data,
                telefones: phones.map(phone => phone.data)
            }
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
            nomeCompleto: studentName.data,
            cpf: cpf.data,
            sexo: sex,
            dataNascimento: birthDate.data.toString(),
            nomeResponsavel: responsibleName.data,
            tipoResponsavel: responsibleType,
            endereco: {
                cep: cep.data,
                logradouro: logradouro.data,
                numero: number?.data?.toString() ?? '',
                bairro: bairro.data,
                municipio: city,
                uf: state
            },
            contatos: {
                email: contactEmail.data,
                telefones: phones.map(phone => phone.data)
            }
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
        setNumber({
            data: null,
            error: false,
            helperText: ''
        })
        setBairro({
            data: '',
            error: false,
            helperText: ''
        })
        setCep({
            data: '',
            error: false,
            helperText: ''
        })
        setCpf({
            data: '',
            error: false,
            helperText: ''
        })
        setResponsibleName({
            data: '',
            error: false,
            helperText: ''
        })
        setLogradouro({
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

    function handleChangeResponsibleName(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setResponsibleName({
            ...responsibleName,
            data: e.target.value
        })

        validateResponsibleName({ ...responsibleName, data: e.target.value })
    }

    // function handleChangePhone(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, id: number) {
    //     const phone = phones.find(phone => phone.id === id)

    //     if (phone) {
    //         setPhones([
    //             ...phones,
    //             { ...phone, id: id, data: e.target.value }
    //         ])
    //     }
    // }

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


    function validateLogradouro(data: FormData<string>) {
        let hasError = false
        if (data.data.length < 1) {
            setLogradouro({
                ...data,
                error: true,
                helperText: "Insira um logradouro válido"
            })
            hasError = true
        } else {
            setLogradouro({
                ...data,
                error: false,
                helperText: ''
            })
            hasError = false
        }
        return hasError
    }

    function validateBairro(data: FormData<string>) {
        let hasError = false
        if (data.data.length < 1) {
            setBairro({
                ...data,
                error: true,
                helperText: "Insira um bairro válido"
            })
            hasError = true
        } else {
            setBairro({
                ...data,
                error: false,
                helperText: ''
            })
            hasError = false
        }
        return hasError
    }

    function handleChangePhone(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setPhone({
            ...phone,
            data: e.target.value
        })

        validatePhone({ ...phone, data: e.target.value })
    }

    function validatePhone(data: FormData<string>) {
        let hasError = false
        if (data.data.length < 1) {
            setCep({
                ...data,
                error: true,
                helperText: "Insira um telefone válido"
            })
            hasError = true
        } else {
            setCep({
                ...data,
                error: false,
                helperText: ''
            })
            hasError = false
        }
        return hasError
    }
    function handleChangeBairro(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setBairro({
            ...bairro,
            data: e.target.value
        })

        validateBairro({ ...bairro, data: e.target.value })
    }

    function validateCep(data: FormData<string>) {
        let hasError = false
        if (data.data.length < 1) {
            setCep({
                ...data,
                error: true,
                helperText: "Insira um CEP válido"
            })
            hasError = true
        } else {
            setCep({
                ...data,
                error: false,
                helperText: ''
            })
            hasError = false
        }
        return hasError
    }

    function handleChangeCep(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setCep({
            ...cep,
            data: e.target.value
        })

        validateCep({ ...cep, data: e.target.value })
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

    function validateNumber(data: FormData<number | null>) {
        let hasError = false
        if (data.data === null) {
            setNumber({
                ...data,
                error: true,
                helperText: "Insira um número válido"
            })
            hasError = true
        } else {
            setNumber({
                ...data,
                error: false,
                helperText: ''
            })
            hasError = false
        }
        return hasError
    }

    function handleChangeNumber(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        if (+e.target.value < 1) return
        setNumber({
            ...number,
            data: + (e.target.value)
        })

        validateNumber({ ...number, data: +e.target.value })
    }


    function handleChangeLogradouro(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setLogradouro({
            ...logradouro,
            data: e.target.value
        })

        validateLogradouro({ ...logradouro, data: e.target.value })
    }

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogContent>
                <Box sx={{ width: '100%' }}>
                    <Stepper activeStep={activeStep}>
                        <Step key={0}>
                            <StepLabel>Identificação</StepLabel>
                        </Step>
                        <Step key={1}>
                            <StepLabel>Endereço</StepLabel>
                        </Step>
                        <Step key={2}>
                            <StepLabel>Contato</StepLabel>
                        </Step>
                    </Stepper>

                    <div className="mt-4">
                        {activeStep === 0 && (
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
                                    <TextField
                                        id="responsible-type"
                                        select
                                        label="Tipo de responsável"
                                        value={responsibleType}
                                        onChange={(e) => setResponsibleType(e.target.value)}
                                    >
                                        {responsibleTypes.map((option) => (
                                            <MenuItem key={option.value} value={option.value}>
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                    <TextField id="responsible-name" label="Nome do responsável" variant="outlined" value={responsibleName.data} error={responsibleName.error} helperText={responsibleName.helperText} onChange={e => handleChangeResponsibleName(e)} />
                                </div>
                            </>
                        )}
                        {activeStep === 1 && (
                            <div className="flex flex-col gap-4">
                                <TextField id="logradouro" label="Logradouro" variant="outlined" value={logradouro.data} error={logradouro.error} helperText={logradouro.helperText} onChange={e => handleChangeLogradouro(e)} />

                                <TextField id="cep" label="CEP" variant="outlined" value={cep.data} error={cep.error} helperText={cep.helperText} onChange={e => handleChangeCep(e)} />

                                <TextField id="number" label="Número" variant="outlined" value={number.data} error={number.error} helperText={number.helperText} onChange={e => handleChangeNumber(e)} type="number" />

                                <TextField id="bairro" label="Bairro" variant="outlined" value={bairro.data} error={bairro.error} helperText={bairro.helperText} onChange={e => handleChangeBairro(e)} />

                                <TextField
                                    id="estado"
                                    select
                                    label="Estado"
                                    value={state}
                                    onChange={(e) => setState(e.target.value)}
                                >
                                    {states.map((option) => (
                                        <MenuItem key={option.value} value={option.value}>
                                            {option.label}
                                        </MenuItem>
                                    ))}
                                </TextField>

                                <TextField
                                    id="city"
                                    select
                                    label="Cidade"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                >
                                    {cities.map((option) => (
                                        <MenuItem key={option.value} value={option.value}>
                                            {option.label}
                                        </MenuItem>
                                    ))}
                                </TextField>

                            </div>
                        )}
                        {activeStep === 2 && (
                            <div className="flex flex-col gap-4">
                                <TextField id="contact-email" label="E-mail para contato" variant="outlined" value={contactEmail.data} error={contactEmail.error} helperText={contactEmail.helperText} onChange={e => handleChangeContactEmail(e)} />

                                <TextField id="phone" label="Telefone" variant="outlined" value={phone.data} error={phone.error} helperText={phone.helperText} onChange={e => handleChangePhone(e)} />
                                {/* {phones.map((phone) => (
                                    <TextField id="contact-email" label="Telefone para contato" variant="outlined" value={phone.data} error={phone.error} helperText={phone.helperText} onChange={e => handleChangePhone(e, phone.id)} />
                                ))} */}
                            </div>
                        )}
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
                        {activeStep === steps.length - 1 ? studentConfirmButton : 'Próximo'}
                    </Button>
                </React.Fragment>
            </DialogActions>
        </Dialog >
    );
}

Dicas para reduzir o código aqui..
O ChatGPT disse:
Seu componente React (ManageStudentModal) está bem estruturado, mas está ficando grande e difícil de manter. Aqui vão dicas práticas e diretas para reduzir, organizar e limpar o código, mantendo a mesma funcionalidade:

✅ 1. Separar as validações em um arquivo utilitário
Crie um arquivo validationUtils.ts com funções puras para validação:

export function validateStringField(value: string, minLength = 1, message = 'Campo inválido') {
    if (value.length < minLength) {
        return { error: true, helperText: message };
    }
    return { error: false, helperText: '' };
}

export function validateCpfField(value: string) {
    const isValid = value.length === 14;
    return {
        error: !isValid,
        helperText: isValid ? '' : 'CPF precisa ser válido'
    };
}

export function validateNumberField(value: number | null) {
    const isValid = value !== null && value > 0;
    return {
        error: !isValid,
        helperText: isValid ? '' : 'Insira um número válido'
    };
}
No seu componente, você só faz:

import { validateCpfField, validateStringField, validateNumberField } from "@/utils/validationUtils";

function validateStudentName(data: FormData<string>) {
    const result = validateStringField(data.data, 3, "Nome precisa ter no mínimo 3 caracteres");
    setStudentName({ ...data, ...result });
    return result.error;
}
Repita para responsibleName, logradouro, etc.

✅ 2. Criar componente para cada etapa
Separe cada step (Identificação, Endereço, Contato) em um componente separado:

Exemplo:
// components/steps/StepIdentificacao.tsx
export default function StepIdentificacao({ studentName, cpf, ...restProps }) {
  return (
    <div className="flex flex-col gap-4">
      <TextField label="Nome" value={studentName.data} onChange={...} />
      <TextField label="CPF" value={cpf.data} onChange={...} />
      {/* outros campos */}
    </div>
  );
}
No ManageStudentModal.tsx, importe os steps:

{activeStep === 0 && <StepIdentificacao {...props} />}
{activeStep === 1 && <StepEndereco {...props} />}
{activeStep === 2 && <StepContato {...props} />}
✅ 3. Agrupar os estados em um único objeto de formulário
Reduza os useState individuais criando um state geral:

const [form, setForm] = useState({
    studentName: { data: '', error: false, helperText: '' },
    cpf: { data: '', error: false, helperText: '' },
    ...
});
E uma função utilitária para alterar:

function updateFormField<T>(field: keyof typeof form, value: T) {
    setForm(prev => ({
        ...prev,
        [field]: {
            ...prev[field],
            data: value
        }
    }));
}
Uso:

onChange={(e) => updateFormField('studentName', e.target.value)}
✅ 4. Remover redundância com useMemo ou useCallback (opcional)
Se notar que algumas funções estão sendo recriadas em cada render, como validateX, handleChangeY, envolva-as com useCallback para otimizar.

✅ 5. Outros pequenos ajustes:
O parseToCpf pode ir para um arquivo formatUtils.ts

Coloque sexes, responsibleTypes, states, cities em constants.ts

Se o FormData<T> é repetido, mova para um arquivo formTypes.ts

🎁 Resultado final:
Código modular e menor

Validações reaproveitáveis

Melhor manutenção e legibilidade

Se quiser, posso te ajudar a extrair um dos steps ou refatorar as validações agora. Deseja isso?

Você disse:
mais algum jeito de reduzir verbosidade? tirando o onchange ja resolve bastante né
O ChatGPT disse:
Sim, remover a verbosidade dos onChange e validações inline já traz um grande alívio visual e estrutural. Mas se você quiser reduzir ainda mais e deixar seu código mais limpo e reutilizável, aqui vão mais estratégias práticas além do onChange:

✅ 1. Crie um Hook personalizado para campos de formulário
Você pode criar um useFormField que encapsula value, error, helperText, onChange, setValue, validate e afins.

Exemplo de hook:
// hooks/useFormField.ts
import { useState } from 'react';

export function useFormField<T>(
    initialValue: T,
    validator?: (value: T) => { error: boolean, helperText: string }
) {
    const [data, setData] = useState<T>(initialValue);
    const [error, setError] = useState(false);
    const [helperText, setHelperText] = useState('');

    const validate = () => {
        if (!validator) return false;
        const result = validator(data);
        setError(result.error);
        setHelperText(result.helperText);
        return result.error;
    }

    const onChange = (value: T) => {
        setData(value);
        if (validator) {
            const result = validator(value);
            setError(result.error);
            setHelperText(result.helperText);
        }
    }

    return {
        data,
        error,
        helperText,
        setData,
        onChange,
        validate
    };
}
Uso no componente:
const name = useFormField('', (value) => validateStringField(value, 3, 'Nome muito curto'));

<TextField
  label="Nome"
  value={name.data}
  error={name.error}
  helperText={name.helperText}
  onChange={(e) => name.onChange(e.target.value)}
/>
✅ Benefícios:
Menos useState

Validação e estado juntos

Menos repetição no JSX

✅ 2. Use uma função de fábrica para campos com estrutura igual
Você pode criar uma função que retorna useFormField já configurado:

const createStringField = (min = 1, message = "Campo inválido") =>
    useFormField('', value => validateStringField(value, min, message));

const createNumberField = () =>
    useFormField<number | null>(null, value => validateNumberField(value));
E depois:

const name = createStringField(3, 'Nome inválido');
const bairro = createStringField(1, 'Bairro inválido');
const numero = createNumberField();
✅ 3. Gerar inputs com função renderField
Se muitos TextFields compartilham estrutura, crie uma função para renderizar:

const renderField = (label: string, field: ReturnType<typeof useFormField>, type = 'text') => (
    <TextField
        label={label}
        type={type}
        value={field.data}
        error={field.error}
        helperText={field.helperText}
        onChange={(e) => field.onChange(type === 'number' ? +e.target.value : e.target.value)}
    />
);
Uso:

{renderField("Nome", name)}
{renderField("CPF", cpf)}
{renderField("Número", numero, "number")}
✅ 4. Componente FormField personalizado (opcional)
Um FormField pode encapsular o TextField e aceitar diretamente field do hook:

const FormField = ({ label, field, type = "text" }) => (
    <TextField
        label={label}
        value={field.data}
        type={type}
        error={field.error}
        helperText={field.helperText}
        onChange={(e) => field.onChange(type === 'number' ? +e.target.value : e.target.value)}
    />
);
Uso:

<FormField label="Nome" field={name} />
✅ Conclusão
✅ Remover onChange duplicados já ajuda muito ✅

🔁 Mas encapsular value, error, helperText e validate com um hook como useFormField reduz muito mais.

🧠 Evite repetir JSX com renderField ou FormField.

📦 Modularize por campos e separe steps em componentes reutilizáveis.

Se quiser, posso montar um exemplo refatorado de um step (Identificação) com essas práticas para você ver a diferença na prática. Quer?




Anexar

Buscar

Estudar

Voz
Nenhum arquivo escolhidoNenhum arquivo escolhido
O ChatGPT pode cometer erros. Por isso, lembre-se de conferir informações relevantes.
