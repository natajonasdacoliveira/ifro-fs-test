import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiBody, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { CreateAlunoDto } from './dto/create-user.dto';
import validarCpf from 'validar-cpf';
import { ContactType, Nationality, Sex } from './enum';
import { UpdateAlunoDto } from './dto/update-user.dto';

@Controller('aluno')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post()
  create(@Body() createUserDto: CreateAlunoDto) {
    if (!validarCpf(createUserDto.cpf)) {
      return "Cpf inválido"
    }
    const filterContacts = createUserDto?.contacts?.filter(contact => Object.values(ContactType).includes(contact.type))
    if (filterContacts.length < 1) {
      return "Informe no mínimo uma forma de contato, tipos válidos: " + JSON.stringify(Object.values(ContactType))
    }
    if (!Object.values(Sex).includes(createUserDto.sex)) {
      return "Sexo inválido, válidos: " + JSON.stringify(Object.values(Sex))
    }
    if (!Object.values(Nationality).includes(createUserDto.nationality)) {
      return "Nacionalidade inválida, válidos: " + JSON.stringify(Object.values(Nationality))
    }
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiQuery({ name: 'search', required: false, type: String })
  findAll(@Query('search') search: string) {
    return this.userService.findAll({ search: search ?? '' });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAlunoDto) {
    if (!dto.cpf || !dto.sex || !dto.nationality) {
      return "Preencha todos os campos"
    }
    if (!validarCpf(dto.cpf)) {
      return "Cpf inválido"
    }
    const filterContacts = dto?.contacts?.filter(contact => Object.values(ContactType).includes(contact.type))

    if (!filterContacts || filterContacts.length < 1) {
      return "Informe no mínimo uma forma de contato, tipos válidos: " + JSON.stringify(Object.values(ContactType))
    }
    if (!Object.values(Sex).includes(dto?.sex)) {
      return "Sexo inválido, válidos: " + JSON.stringify(Object.values(Sex))
    }
    if (!Object.values(Nationality).includes(dto.nationality)) {
      return "Nacionalidade inválida, válidos: " + JSON.stringify(Object.values(Nationality))
    }
    return this.userService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
