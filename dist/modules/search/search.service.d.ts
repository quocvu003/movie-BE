import { TmdbService } from '../tmdb/tmdb.service';
export declare class SearchService {
    private readonly tmdbService;
    constructor(tmdbService: TmdbService);
    searchMulti(query: string, page: number): Promise<any>;
    searchMovies(query: string, page: number): Promise<any>;
    searchTv(query: string, page: number): Promise<any>;
}
