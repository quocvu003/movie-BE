import {
    Controller,
    Get,
    Post,
    Delete,
    Body,
    Param,
    Query,
    UseGuards,
    Request,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AddFavoriteDto } from './dto/add-favorite.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    async getProfile(@Request() req) {
        return this.usersService.getProfile(req.user.id);
    }

    @Get('favorites')
    @UseGuards(JwtAuthGuard)
    async getFavorites(@Request() req) {
        return this.usersService.getFavorites(req.user.id);
    }

    @Post('favorites')
    @UseGuards(JwtAuthGuard)
    async addFavorite(@Request() req, @Body() addFavoriteDto: AddFavoriteDto) {
        return this.usersService.addFavorite(req.user.id, addFavoriteDto);
    }

    @Delete('favorites/:tmdbId')
    @UseGuards(JwtAuthGuard)
    async removeFavorite(
        @Request() req,
        @Param('tmdbId') tmdbId: string,
        @Query('mediaType') mediaType: string,
    ) {
        return this.usersService.removeFavorite(
            req.user.id,
            parseInt(tmdbId, 10),
            mediaType,
        );
    }

    @Get('favorites/check/:tmdbId')
    @UseGuards(JwtAuthGuard)
    async checkFavorite(
        @Request() req,
        @Param('tmdbId') tmdbId: string,
        @Query('mediaType') mediaType: string,
    ) {
        return this.usersService.isFavorite(
            req.user.id,
            parseInt(tmdbId, 10),
            mediaType,
        );
    }
}
