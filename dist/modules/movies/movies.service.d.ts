import { TmdbService } from '../tmdb/tmdb.service';
export declare class MoviesService {
    private readonly tmdbService;
    constructor(tmdbService: TmdbService);
    getPopular(page: number): Promise<any>;
    getTopRated(page: number): Promise<any>;
    getNowPlaying(page: number): Promise<any>;
    getUpcoming(page: number): Promise<any>;
    getDetails(id: number): Promise<any>;
    getCredits(id: number): Promise<any>;
    getVideos(id: number): Promise<any>;
    getSimilar(id: number, page: number): Promise<any>;
    getRecommendations(id: number, page: number): Promise<any>;
    discover(params: any): Promise<any>;
}
