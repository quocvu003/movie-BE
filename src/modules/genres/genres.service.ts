import { Injectable } from '@nestjs/common';
import { TmdbService } from '../tmdb/tmdb.service';

@Injectable()
export class GenresService {
    constructor(private readonly tmdbService: TmdbService) { }

    async getMovieGenres() {
        return this.tmdbService.getMovieGenres();
    }

    async getTvGenres() {
        return this.tmdbService.getTvGenres();
    }
}
