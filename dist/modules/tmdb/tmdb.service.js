"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TmdbService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
let TmdbService = class TmdbService {
    configService;
    api;
    imageBaseUrl = 'https://image.tmdb.org/t/p';
    constructor(configService) {
        this.configService = configService;
        this.api = axios_1.default.create({
            baseURL: this.configService.get('TMDB_BASE_URL'),
            headers: {
                Authorization: `Bearer ${this.configService.get('TMDB_ACCESS_TOKEN')}`,
                'Content-Type': 'application/json',
            },
        });
    }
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
    async getMovieDetails(id) {
        const { data } = await this.api.get(`/movie/${id}`, { params: { language: 'vi-VN' } });
        return this.transformMovieDetails(data);
    }
    async getMovieCredits(id) {
        const { data } = await this.api.get(`/movie/${id}/credits`, { params: { language: 'vi-VN' } });
        return data;
    }
    async getMovieVideos(id) {
        const { data } = await this.api.get(`/movie/${id}/videos`, { params: { language: 'vi-VN' } });
        const { data: enData } = await this.api.get(`/movie/${id}/videos`, { params: { language: 'en-US' } });
        return {
            ...data,
            results: [...data.results, ...enData.results.filter(v => !data.results.find(r => r.id === v.id))],
        };
    }
    async getSimilarMovies(id, page = 1) {
        const { data } = await this.api.get(`/movie/${id}/similar`, { params: { page, language: 'vi-VN' } });
        return this.transformResults(data);
    }
    async getMovieRecommendations(id, page = 1) {
        const { data } = await this.api.get(`/movie/${id}/recommendations`, { params: { page, language: 'vi-VN' } });
        return this.transformResults(data);
    }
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
    async getTvDetails(id) {
        const { data } = await this.api.get(`/tv/${id}`, { params: { language: 'vi-VN' } });
        return this.transformTvDetails(data);
    }
    async getTvCredits(id) {
        const { data } = await this.api.get(`/tv/${id}/credits`, { params: { language: 'vi-VN' } });
        return data;
    }
    async getTvVideos(id) {
        const { data } = await this.api.get(`/tv/${id}/videos`, { params: { language: 'vi-VN' } });
        const { data: enData } = await this.api.get(`/tv/${id}/videos`, { params: { language: 'en-US' } });
        return {
            ...data,
            results: [...data.results, ...enData.results.filter(v => !data.results.find(r => r.id === v.id))],
        };
    }
    async getSimilarTv(id, page = 1) {
        const { data } = await this.api.get(`/tv/${id}/similar`, { params: { page, language: 'vi-VN' } });
        return this.transformResults(data, 'tv');
    }
    async searchMulti(query, page = 1) {
        const { data } = await this.api.get('/search/multi', { params: { query, page, language: 'vi-VN' } });
        return {
            ...data,
            results: data.results.map((item) => this.transformItem(item, item.media_type)),
        };
    }
    async searchMovies(query, page = 1) {
        const { data } = await this.api.get('/search/movie', { params: { query, page, language: 'vi-VN' } });
        return this.transformResults(data);
    }
    async searchTv(query, page = 1) {
        const { data } = await this.api.get('/search/tv', { params: { query, page, language: 'vi-VN' } });
        return this.transformResults(data, 'tv');
    }
    async getTrending(mediaType = 'all', timeWindow = 'day', page = 1) {
        const { data } = await this.api.get(`/trending/${mediaType}/${timeWindow}`, { params: { page, language: 'vi-VN' } });
        return {
            ...data,
            results: data.results.map((item) => this.transformItem(item, item.media_type || mediaType)),
        };
    }
    async getMovieGenres() {
        const { data } = await this.api.get('/genre/movie/list', { params: { language: 'vi-VN' } });
        return data;
    }
    async getTvGenres() {
        const { data } = await this.api.get('/genre/tv/list', { params: { language: 'vi-VN' } });
        return data;
    }
    async discoverMovies(params) {
        const { data } = await this.api.get('/discover/movie', {
            params: { ...params, language: 'vi-VN' }
        });
        return this.transformResults(data);
    }
    async discoverTv(params) {
        const { data } = await this.api.get('/discover/tv', {
            params: { ...params, language: 'vi-VN' }
        });
        return this.transformResults(data, 'tv');
    }
    transformResults(data, mediaType = 'movie') {
        return {
            ...data,
            results: data.results.map((item) => this.transformItem(item, mediaType)),
        };
    }
    transformItem(item, mediaType = 'movie') {
        return {
            ...item,
            media_type: mediaType,
            poster_url: item.poster_path ? `${this.imageBaseUrl}/w500${item.poster_path}` : null,
            backdrop_url: item.backdrop_path ? `${this.imageBaseUrl}/original${item.backdrop_path}` : null,
            profile_url: item.profile_path ? `${this.imageBaseUrl}/w500${item.profile_path}` : null,
        };
    }
    transformMovieDetails(data) {
        return {
            ...data,
            media_type: 'movie',
            poster_url: data.poster_path ? `${this.imageBaseUrl}/w500${data.poster_path}` : null,
            backdrop_url: data.backdrop_path ? `${this.imageBaseUrl}/original${data.backdrop_path}` : null,
        };
    }
    transformTvDetails(data) {
        return {
            ...data,
            media_type: 'tv',
            poster_url: data.poster_path ? `${this.imageBaseUrl}/w500${data.poster_path}` : null,
            backdrop_url: data.backdrop_path ? `${this.imageBaseUrl}/original${data.backdrop_path}` : null,
        };
    }
    getImageUrl(path, size = 'w500') {
        if (!path)
            return null;
        return `${this.imageBaseUrl}/${size}${path}`;
    }
};
exports.TmdbService = TmdbService;
exports.TmdbService = TmdbService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], TmdbService);
//# sourceMappingURL=tmdb.service.js.map