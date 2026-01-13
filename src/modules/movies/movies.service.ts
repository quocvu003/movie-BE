import { Injectable } from '@nestjs/common';
import { TmdbService } from '../tmdb/tmdb.service';

@Injectable()
export class MoviesService {
    constructor(private readonly tmdbService: TmdbService) { }

    async getPopular(page: number) {
        return this.tmdbService.getPopularMovies(page);
    }

    async getTopRated(page: number) {
        return this.tmdbService.getTopRatedMovies(page);
    }

    async getNowPlaying(page: number) {
        return this.tmdbService.getNowPlayingMovies(page);
    }

    async getUpcoming(page: number) {
        return this.tmdbService.getUpcomingMovies(page);
    }

    async getDetails(id: number) {
        return this.tmdbService.getMovieDetails(id);
    }

    async getCredits(id: number) {
        return this.tmdbService.getMovieCredits(id);
    }

    async getVideos(id: number) {
        return this.tmdbService.getMovieVideos(id);
    }

    async getSimilar(id: number, page: number) {
        return this.tmdbService.getSimilarMovies(id, page);
    }

    async getRecommendations(id: number, page: number) {
        return this.tmdbService.getMovieRecommendations(id, page);
    }

    async discover(params: any) {
        return this.tmdbService.discoverMovies(params);
    }
}
