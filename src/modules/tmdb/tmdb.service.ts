import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class TmdbService {
    private readonly api: AxiosInstance;
    private readonly imageBaseUrl = 'https://image.tmdb.org/t/p';

    constructor(private configService: ConfigService) {
        this.api = axios.create({
            baseURL: this.configService.get('TMDB_BASE_URL'),
            headers: {
                Authorization: `Bearer ${this.configService.get('TMDB_ACCESS_TOKEN')}`,
                'Content-Type': 'application/json',
            },
        });
    }

    // Movies
    async getPopularMovies(page = 1) {
        const { data } = await this.api.get('/movie/popular', { params: { page, language: 'vi-VN' } });
        return this.transformResults(data);
    }

    async getTopRatedMovies(page = 1) {
        const { data } = await this.api.get('/movie/top_rated', { params: { page, language: 'vi-VN' } });
        return this.transformResults(data);
    }

    async getNowPlayingMovies(page = 1) {
        const { data } = await this.api.get('/movie/now_playing', { params: { page, language: 'vi-VN' } });
        return this.transformResults(data);
    }

    async getUpcomingMovies(page = 1) {
        const { data } = await this.api.get('/movie/upcoming', { params: { page, language: 'vi-VN' } });
        return this.transformResults(data);
    }

    async getMovieDetails(id: number) {
        const { data } = await this.api.get(`/movie/${id}`, { params: { language: 'vi-VN' } });
        return this.transformMovieDetails(data);
    }

    async getMovieCredits(id: number) {
        const { data } = await this.api.get(`/movie/${id}/credits`, { params: { language: 'vi-VN' } });
        return data;
    }

    async getMovieVideos(id: number) {
        const { data } = await this.api.get(`/movie/${id}/videos`, { params: { language: 'vi-VN' } });
        // Also get English videos as fallback
        const { data: enData } = await this.api.get(`/movie/${id}/videos`, { params: { language: 'en-US' } });
        return {
            ...data,
            results: [...data.results, ...enData.results.filter(v => !data.results.find(r => r.id === v.id))],
        };
    }

    async getSimilarMovies(id: number, page = 1) {
        const { data } = await this.api.get(`/movie/${id}/similar`, { params: { page, language: 'vi-VN' } });
        return this.transformResults(data);
    }

    async getMovieRecommendations(id: number, page = 1) {
        const { data } = await this.api.get(`/movie/${id}/recommendations`, { params: { page, language: 'vi-VN' } });
        return this.transformResults(data);
    }

    // TV Shows
    async getPopularTv(page = 1) {
        const { data } = await this.api.get('/tv/popular', { params: { page, language: 'vi-VN' } });
        return this.transformResults(data, 'tv');
    }

    async getTopRatedTv(page = 1) {
        const { data } = await this.api.get('/tv/top_rated', { params: { page, language: 'vi-VN' } });
        return this.transformResults(data, 'tv');
    }

    async getAiringTodayTv(page = 1) {
        const { data } = await this.api.get('/tv/airing_today', { params: { page, language: 'vi-VN' } });
        return this.transformResults(data, 'tv');
    }

    async getOnTheAirTv(page = 1) {
        const { data } = await this.api.get('/tv/on_the_air', { params: { page, language: 'vi-VN' } });
        return this.transformResults(data, 'tv');
    }

    async getTvDetails(id: number) {
        const { data } = await this.api.get(`/tv/${id}`, { params: { language: 'vi-VN' } });
        return this.transformTvDetails(data);
    }

    async getTvCredits(id: number) {
        const { data } = await this.api.get(`/tv/${id}/credits`, { params: { language: 'vi-VN' } });
        return data;
    }

    async getTvVideos(id: number) {
        const { data } = await this.api.get(`/tv/${id}/videos`, { params: { language: 'vi-VN' } });
        const { data: enData } = await this.api.get(`/tv/${id}/videos`, { params: { language: 'en-US' } });
        return {
            ...data,
            results: [...data.results, ...enData.results.filter(v => !data.results.find(r => r.id === v.id))],
        };
    }

    async getSimilarTv(id: number, page = 1) {
        const { data } = await this.api.get(`/tv/${id}/similar`, { params: { page, language: 'vi-VN' } });
        return this.transformResults(data, 'tv');
    }

    // Search
    async searchMulti(query: string, page = 1) {
        const { data } = await this.api.get('/search/multi', { params: { query, page, language: 'vi-VN' } });
        return {
            ...data,
            results: data.results.map((item: any) => this.transformItem(item, item.media_type)),
        };
    }

    async searchMovies(query: string, page = 1) {
        const { data } = await this.api.get('/search/movie', { params: { query, page, language: 'vi-VN' } });
        return this.transformResults(data);
    }

    async searchTv(query: string, page = 1) {
        const { data } = await this.api.get('/search/tv', { params: { query, page, language: 'vi-VN' } });
        return this.transformResults(data, 'tv');
    }

    // Trending
    async getTrending(mediaType: string = 'all', timeWindow: string = 'day', page = 1) {
        const { data } = await this.api.get(`/trending/${mediaType}/${timeWindow}`, { params: { page, language: 'vi-VN' } });
        return {
            ...data,
            results: data.results.map((item: any) => this.transformItem(item, item.media_type || mediaType)),
        };
    }

    // Genres
    async getMovieGenres() {
        const { data } = await this.api.get('/genre/movie/list', { params: { language: 'vi-VN' } });
        return data;
    }

    async getTvGenres() {
        const { data } = await this.api.get('/genre/tv/list', { params: { language: 'vi-VN' } });
        return data;
    }

    // Discover
    async discoverMovies(params: any) {
        const { data } = await this.api.get('/discover/movie', {
            params: { ...params, language: 'vi-VN' }
        });
        return this.transformResults(data);
    }

    async discoverTv(params: any) {
        const { data } = await this.api.get('/discover/tv', {
            params: { ...params, language: 'vi-VN' }
        });
        return this.transformResults(data, 'tv');
    }

    // Helper methods
    private transformResults(data: any, mediaType = 'movie') {
        return {
            ...data,
            results: data.results.map((item: any) => this.transformItem(item, mediaType)),
        };
    }

    private transformItem(item: any, mediaType = 'movie') {
        return {
            ...item,
            media_type: mediaType,
            poster_url: item.poster_path ? `${this.imageBaseUrl}/w500${item.poster_path}` : null,
            backdrop_url: item.backdrop_path ? `${this.imageBaseUrl}/original${item.backdrop_path}` : null,
            profile_url: item.profile_path ? `${this.imageBaseUrl}/w500${item.profile_path}` : null,
        };
    }

    private transformMovieDetails(data: any) {
        return {
            ...data,
            media_type: 'movie',
            poster_url: data.poster_path ? `${this.imageBaseUrl}/w500${data.poster_path}` : null,
            backdrop_url: data.backdrop_path ? `${this.imageBaseUrl}/original${data.backdrop_path}` : null,
        };
    }

    private transformTvDetails(data: any) {
        return {
            ...data,
            media_type: 'tv',
            poster_url: data.poster_path ? `${this.imageBaseUrl}/w500${data.poster_path}` : null,
            backdrop_url: data.backdrop_path ? `${this.imageBaseUrl}/original${data.backdrop_path}` : null,
        };
    }

    getImageUrl(path: string, size = 'w500') {
        if (!path) return null;
        return `${this.imageBaseUrl}/${size}${path}`;
    }
}
