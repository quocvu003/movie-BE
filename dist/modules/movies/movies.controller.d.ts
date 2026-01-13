import { MoviesService } from './movies.service';
export declare class MoviesController {
    private readonly moviesService;
    constructor(moviesService: MoviesService);
    getPopular(page?: string): Promise<any>;
    getTopRated(page?: string): Promise<any>;
    getNowPlaying(page?: string): Promise<any>;
    getUpcoming(page?: string): Promise<any>;
    discover(params: any): Promise<any>;
    getDetails(id: number): Promise<any>;
    getCredits(id: number): Promise<any>;
    getVideos(id: number): Promise<any>;
    getSimilar(id: number, page?: string): Promise<any>;
    getRecommendations(id: number, page?: string): Promise<any>;
}
