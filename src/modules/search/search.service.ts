import { Injectable } from '@nestjs/common';
import { TmdbService } from '../tmdb/tmdb.service';

@Injectable()
export class SearchService {
    constructor(private readonly tmdbService: TmdbService) { }

    async searchMulti(query: string, page: number) {
        return this.tmdbService.searchMulti(query, page);
    }

    async searchMovies(query: string, page: number) {
        return this.tmdbService.searchMovies(query, page);
    }

    async searchTv(query: string, page: number) {
        return this.tmdbService.searchTv(query, page);
    }
}
