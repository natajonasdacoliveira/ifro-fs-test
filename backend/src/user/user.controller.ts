import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiBody, ApiQuery } from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import validarCpf from 'validar-cpf';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    if (!validarCpf(createUserDto.cpf)) {
      return "Cpf inválido"
    }
    if (((createUserDto?.contact?.emails?.length ?? 0) < 1) && ((createUserDto?.contact?.phones?.length ?? 0) < 1)) {
      return "Informe no mínimo uma forma de contato"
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
  update(@Param('id') id: string, @Body() updateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
