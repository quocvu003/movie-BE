import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('favorites')
export class Favorite {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @Column()
    tmdbId: number;

    @Column()
    mediaType: string; // 'movie' or 'tv'

    @Column({ nullable: true })
    title: string;

    @Column({ nullable: true })
    posterPath: string;

    @Column({ type: 'float', nullable: true })
    voteAverage: number;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.favorites, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    user: User;
}
