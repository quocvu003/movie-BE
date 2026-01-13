import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Favorite } from './entities/favorite.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { AddFavoriteDto } from './dto/add-favorite.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
        @InjectRepository(Favorite)
        private favoritesRepository: Repository<Favorite>,
    ) { }

    async create(createUserDto: CreateUserDto): Promise<User> {
        const existingUser = await this.usersRepository.findOne({
            where: { email: createUserDto.email },
        });

        if (existingUser) {
            throw new ConflictException('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const user = this.usersRepository.create({
            ...createUserDto,
            password: hashedPassword,
        });

        return this.usersRepository.save(user);
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.usersRepository.findOne({ where: { email } });
    }

    async findById(id: number): Promise<User | null> {
        return this.usersRepository.findOne({ where: { id } });
    }

    async getProfile(userId: number) {
        const user = await this.usersRepository.findOne({
            where: { id: userId },
            select: ['id', 'email', 'name', 'avatar', 'createdAt'],
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    async getFavorites(userId: number) {
        return this.favoritesRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
    }

    async addFavorite(userId: number, addFavoriteDto: AddFavoriteDto) {
        const existing = await this.favoritesRepository.findOne({
            where: {
                userId,
                tmdbId: addFavoriteDto.tmdbId,
                mediaType: addFavoriteDto.mediaType,
            },
        });

        if (existing) {
            return existing;
        }

        const favorite = this.favoritesRepository.create({
            userId,
            ...addFavoriteDto,
        });

        return this.favoritesRepository.save(favorite);
    }

    async removeFavorite(userId: number, tmdbId: number, mediaType: string) {
        const result = await this.favoritesRepository.delete({
            userId,
            tmdbId,
            mediaType,
        });

        if (result.affected === 0) {
            throw new NotFoundException('Favorite not found');
        }

        return { message: 'Favorite removed successfully' };
    }

    async isFavorite(userId: number, tmdbId: number, mediaType: string) {
        const favorite = await this.favoritesRepository.findOne({
            where: { userId, tmdbId, mediaType },
        });

        return { isFavorite: !!favorite };
    }
}
