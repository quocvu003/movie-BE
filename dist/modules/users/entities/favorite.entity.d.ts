import { User } from './user.entity';
export declare class Favorite {
    id: number;
    userId: number;
    tmdbId: number;
    mediaType: string;
    title: string;
    posterPath: string;
    voteAverage: number;
    createdAt: Date;
    user: User;
}
