import { Favorite } from './favorite.entity';
export declare class User {
    id: number;
    email: string;
    password: string;
    name: string;
    avatar: string;
    createdAt: Date;
    updatedAt: Date;
    favorites: Favorite[];
}
