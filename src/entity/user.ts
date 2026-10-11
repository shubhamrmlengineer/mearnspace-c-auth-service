import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({ length: 100 })
    firstName!: string

    @Column({ length: 100 })
    lastName!: string

    @Column({ unique: true })
    email!: string

    @Column()
    password!: string
}
