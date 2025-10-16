
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Contact } from './contact.entity';

@Entity()
export class Student {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        nullable: false,
    })
    name: string;

    @Column({
        type: Date,
        nullable: false
    })
    birthDate: Date;

    @Column({ nullable: false })
    sex: string;

    @Column({
        nullable: false,
    })
    nationality: string;

    @Column({
        nullable: false,
    })
    cpf: string;

    @OneToMany(() => Contact, contact => contact.user, { cascade: true })
    contacts: Contact[];
}
