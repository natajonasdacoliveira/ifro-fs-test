import { Entity, Column, PrimaryGeneratedColumn, ForeignKey, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { ApiProperty } from '@nestjs/swagger';
import { ContactType } from '../enum';

@Entity()
export class Contact {
    @PrimaryGeneratedColumn()
    @ApiProperty()
    id: number;

    @Column({
        nullable: true,
    })
    @ApiProperty()
    value: string;

    @Column({
        nullable: false
    })
    @ApiProperty()
    type: ContactType;

    @ManyToOne(() => User, (user) => user.contacts)
    user: User
}
