import { UsersService } from './users.service';
import { AddFavoriteDto } from './dto/add-favorite.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(req: any): Promise<import("./entities/user.entity").User>;
    getFavorites(req: any): Promise<import("./entities/favorite.entity").Favorite[]>;
    addFavorite(req: any, addFavoriteDto: AddFavoriteDto): Promise<import("./entities/favorite.entity").Favorite>;
    removeFavorite(req: any, tmdbId: string, mediaType: string): Promise<{
        message: string;
    }>;
    checkFavorite(req: any, tmdbId: string, mediaType: string): Promise<{
        isFavorite: boolean;
    }>;
}
