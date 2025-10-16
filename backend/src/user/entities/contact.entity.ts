import { Entity, Column, PrimaryGeneratedColumn, ForeignKey, ManyToOne } from 'typeorm';
import { Student } from './user.entity';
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

    @ManyToOne(() => Student, (user) => user.contacts, {onDelete: 'CASCADE'})
    user: Student
}
