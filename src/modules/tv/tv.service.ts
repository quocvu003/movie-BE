import { Injectable } from '@nestjs/common';
import { TmdbService } from '../tmdb/tmdb.service';

@Injectable()
export class TvService {
    constructor(private readonly tmdbService: TmdbService) { }

    async getPopular(page: number) {
        return this.tmdbService.getPopularTv(page);
    }

    async getTopRated(page: number) {
        return this.tmdbService.getTopRatedTv(page);
    }

    async getAiringToday(page: number) {
        return this.tmdbService.getAiringTodayTv(page);
    }

    async getOnTheAir(page: number) {
        return this.tmdbService.getOnTheAirTv(page);
    }

    async getDetails(id: number) {
        return this.tmdbService.getTvDetails(id);
    }

    async getCredits(id: number) {
        return this.tmdbService.getTvCredits(id);
    }

    async getVideos(id: number) {
        return this.tmdbService.getTvVideos(id);
    }

    async getSimilar(id: number, page: number) {
        return this.tmdbService.getSimilarTv(id, page);
    }

    async discover(params: any) {
        return this.tmdbService.discoverTv(params);
    }
}
