import { TvService } from './tv.service';
export declare class TvController {
    private readonly tvService;
    constructor(tvService: TvService);
    getPopular(page?: string): Promise<any>;
    getTopRated(page?: string): Promise<any>;
    getAiringToday(page?: string): Promise<any>;
    getOnTheAir(page?: string): Promise<any>;
    discover(params: any): Promise<any>;
    getDetails(id: number): Promise<any>;
    getCredits(id: number): Promise<any>;
    getVideos(id: number): Promise<any>;
    getSimilar(id: number, page?: string): Promise<any>;
}
