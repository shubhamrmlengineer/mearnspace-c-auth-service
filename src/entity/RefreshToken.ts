import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    UpdateDateColumn,
    CreateDateColumn,
} from 'typeorm'
import { User } from './user'

@Entity({ name: 'refresh_tokens' })
export class RefreshToken {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({ type: 'timestamp' })
    expiresAt!: Date

    @ManyToOne(() => User)
    user!: User

    @UpdateDateColumn()
    updatedAt!: number

    @CreateDateColumn()
    createdAt!: number
}
