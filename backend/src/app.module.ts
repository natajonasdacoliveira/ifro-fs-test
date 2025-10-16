
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { UserController } from './user/user.controller';
import { Student } from './user/entities/user.entity';
import { Contact } from './user/entities/contact.entity';
import { TestModule } from './test/test.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3307,
      username: 'root',
      password: 'root',
      database: 'meubanco',
      synchronize: true,
      autoLoadEntities: true,
      entities: [
        Student,
        Contact
      ]
    }),
    UserModule,
    TestModule,
  ],
})
export class AppModule { }
