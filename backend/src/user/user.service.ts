import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOperator, ILike, Like, Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { Contact } from './entities/contact.entity';
import { ContactType } from './enum';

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
    const user = await this.usersRepository.save({
      cpf: createUserDto.cpf,
      birthDate: createUserDto.birthDate,
      sex: createUserDto.sex,
      name: createUserDto.name,
      nationality: createUserDto.nationality,
    })
    await createUserDto.contact.emails.forEach(async email => {
      await this.contactsRepository.save({
        type: ContactType.EMAIL,
        user: user,
        value: email
      })
    });
    createUserDto.contact.emails.forEach(async email => {
      await this.contactsRepository.save({
        type: ContactType.EMAIL,
        user: user,
        value: email
      })
    });

    return await this.usersRepository.find({
      where: {
        id: user.id
      }
    })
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
    });
  }


  findOne(id: number) {
    User
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
