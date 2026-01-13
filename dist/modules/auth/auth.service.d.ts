import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(createUserDto: CreateUserDto): Promise<{
        user: {
            id: number;
            email: string;
            name: string;
        };
        access_token: string;
    }>;
    login(email: string, password: string): Promise<{
        user: {
            id: number;
            email: string;
            name: string;
            avatar: string;
        };
        access_token: string;
    }>;
    validateUser(userId: number): Promise<import("../users/entities/user.entity").User | null>;
}
