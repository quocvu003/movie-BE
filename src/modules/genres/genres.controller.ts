import { Controller, Get } from '@nestjs/common';
import { GenresService } from './genres.service';

@Controller('genres')
export class GenresController {
    constructor(private readonly genresService: GenresService) { }

    @Get('movie')
    async getMovieGenres() {
        return this.genresService.getMovieGenres();
    }

    @Get('tv')
    async getTvGenres() {
        return this.genresService.getTvGenres();
    }
}
