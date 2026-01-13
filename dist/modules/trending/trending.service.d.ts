import { TmdbService } from '../tmdb/tmdb.service';
export declare class TrendingService {
    private readonly tmdbService;
    constructor(tmdbService: TmdbService);
    getTrending(mediaType: string, timeWindow: string, page: number): Promise<any>;
}
