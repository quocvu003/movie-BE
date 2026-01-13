import { GenresService } from './genres.service';
export declare class GenresController {
    private readonly genresService;
    constructor(genresService: GenresService);
    getMovieGenres(): Promise<any>;
    getTvGenres(): Promise<any>;
}
