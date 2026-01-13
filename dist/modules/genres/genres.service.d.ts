import { TmdbService } from '../tmdb/tmdb.service';
export declare class GenresService {
    private readonly tmdbService;
    constructor(tmdbService: TmdbService);
    getMovieGenres(): Promise<any>;
    getTvGenres(): Promise<any>;
}
