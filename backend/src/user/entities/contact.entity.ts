import { Entity, Column, PrimaryGeneratedColumn, ForeignKey, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity()
export class Contact {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        nullable: true,
    })
    value: string;

    @Column({
        nullable: false
    })
    type: string;

    @ManyToOne(() => User, (user) => user.contacts)
    user: User
}
