import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Favorite } from './entities/favorite.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { AddFavoriteDto } from './dto/add-favorite.dto';
export declare class UsersService {
    private usersRepository;
    private favoritesRepository;
    constructor(usersRepository: Repository<User>, favoritesRepository: Repository<Favorite>);
    create(createUserDto: CreateUserDto): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
    getProfile(userId: number): Promise<User>;
    getFavorites(userId: number): Promise<Favorite[]>;
    addFavorite(userId: number, addFavoriteDto: AddFavoriteDto): Promise<Favorite>;
    removeFavorite(userId: number, tmdbId: number, mediaType: string): Promise<{
        message: string;
    }>;
    isFavorite(userId: number, tmdbId: number, mediaType: string): Promise<{
        isFavorite: boolean;
    }>;
}
