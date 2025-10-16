import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOperator, ILike, In, Like, Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { Contact } from './entities/contact.entity';
import { ContactType } from './enum';
import { UpdateUserDto } from './dto/update-user.dto';

interface FindAll {
  search: string
}
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,

    @InjectRepository(Contact)
    private contactsRepository: Repository<Contact>
  ) { }
  async create(createUserDto: CreateUserDto) {
    return await this.usersRepository.save({
      cpf: createUserDto.cpf,
      birthDate: createUserDto.birthDate,
      sex: createUserDto.sex,
      name: createUserDto.name,
      nationality: createUserDto.nationality,
      contacts: createUserDto.contacts
    })

    // return await this.usersRepository.findOne({
    //   relations: {
    //     contacts: true
    //   },
    //   where: {
    //     id: user.id,
    //   },
    // })
  }

  findAll(params: FindAll) {
    const search = params.search.trim()
    return this.usersRepository.find({
      // where: [{
      // name: ILike(search),
      // cpf: ILike(search),
      // nationality: Like(params.search),
      // sex: Like(params.search),
      // }]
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

  async update(id: number, dto: UpdateUserDto) {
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
  remove(id: number) {
    return this.usersRepository.delete(id)
  }
}
