import { TrendingService } from './trending.service';
export declare class TrendingController {
    private readonly trendingService;
    constructor(trendingService: TrendingService);
    getTrending(mediaType: string, timeWindow: string, page?: string): Promise<any>;
}
