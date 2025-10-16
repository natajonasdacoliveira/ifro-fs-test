import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from './entities/user.entity';
import { Contact } from './entities/contact.entity';

@Module({
  controllers: [UserController],
  providers: [UserService],
  imports: [TypeOrmModule.forFeature([Student]),TypeOrmModule.forFeature([Contact])],

})
export class UserModule { }
