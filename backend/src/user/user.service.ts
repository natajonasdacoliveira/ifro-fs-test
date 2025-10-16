import { Injectable } from '@nestjs/common';
import { Student } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOperator, ILike, In, Like, Repository } from 'typeorm';
import { CreateAlunoDto } from './dto/create-user.dto';
import { Contact } from './entities/contact.entity';
import { ContactType } from './enum';
import { UpdateAlunoDto } from './dto/update-user.dto';

interface FindAll {
  search: string
}
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(Student)
    private usersRepository: Repository<Student>,

    @InjectRepository(Contact)
    private contactsRepository: Repository<Contact>
  ) { }
  async create(createUserDto: CreateAlunoDto) {
    const user = await this.usersRepository.save({
      cpf: createUserDto.cpf,
      birthDate: createUserDto.birthDate,
      sex: createUserDto.sex,
      name: createUserDto.name,
      nationality: createUserDto.nationality,
      contacts: createUserDto.contacts
    })
    return user
    
  }

  findAll(params: FindAll) {
    return this.usersRepository.find({
      relations: { contacts: true }
    });
  }

  findOne(id: number) {
    return this.usersRepository.findOne({
      where: { id: id }, relations: {
        contacts: true
      }
    })
  }

  async update(id: number, dto: UpdateAlunoDto) {
    await this.usersRepository.update(id, {
      cpf: dto.cpf,
      birthDate: dto.birthDate,
      sex: dto.sex,
      name: dto.name,
      nationality: dto.nationality,
    })
    const user = await this.usersRepository.findOne({
      where: {
        id: id
      }
    })
    if (!user) {
      return "Falha ao procurar usuário"
    }
    const contacts = await this.contactsRepository.findBy({
      user: user
    })

    await dto.contacts.forEach(async element => {
      if (element.id === 0 || !element.id) {
        await this.contactsRepository.save({ ...element, user: user })
      } else {
        if (!contacts.map(contact => contact.id).includes(element.id)) {
          return "Não possui acesso ao contato"
        }
        await this.contactsRepository.update(element.id, element)
      }
    });

    return await this.usersRepository.findOne({
      where: {
        id: id
      },
      relations: {
        contacts: true
      }
    })
  }
  async remove(id: number) {
    const user = await this.usersRepository.findOne({
      where: {
        id: id
      }
    })
    if (!user) {
      return "Falha ao procurar usuário"
    }
    const contacts = await this.contactsRepository.findBy({
      user: user
    })
    await contacts.forEach(async element => {
      await this.contactsRepository.delete(element.id)
    });
    await this.contactsRepository.delete(contacts)
    return this.usersRepository.delete(id)
  }
}
