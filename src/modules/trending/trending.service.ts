import { Injectable } from '@nestjs/common';
import { TmdbService } from '../tmdb/tmdb.service';

@Injectable()
export class TrendingService {
    constructor(private readonly tmdbService: TmdbService) { }

    async getTrending(mediaType: string, timeWindow: string, page: number) {
        return this.tmdbService.getTrending(mediaType, timeWindow, page);
    }
}
