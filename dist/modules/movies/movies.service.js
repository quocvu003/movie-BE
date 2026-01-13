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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoviesService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_service_1 = require("../tmdb/tmdb.service");
let MoviesService = class MoviesService {
    tmdbService;
    constructor(tmdbService) {
        this.tmdbService = tmdbService;
    }
    async getPopular(page) {
        return this.tmdbService.getPopularMovies(page);
    }
    async getTopRated(page) {
        return this.tmdbService.getTopRatedMovies(page);
    }
    async getNowPlaying(page) {
        return this.tmdbService.getNowPlayingMovies(page);
    }
    async getUpcoming(page) {
        return this.tmdbService.getUpcomingMovies(page);
    }
    async getDetails(id) {
        return this.tmdbService.getMovieDetails(id);
    }
    async getCredits(id) {
        return this.tmdbService.getMovieCredits(id);
    }
    async getVideos(id) {
        return this.tmdbService.getMovieVideos(id);
    }
    async getSimilar(id, page) {
        return this.tmdbService.getSimilarMovies(id, page);
    }
    async getRecommendations(id, page) {
        return this.tmdbService.getMovieRecommendations(id, page);
    }
    async discover(params) {
        return this.tmdbService.discoverMovies(params);
    }
};
exports.MoviesService = MoviesService;
exports.MoviesService = MoviesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tmdb_service_1.TmdbService])
], MoviesService);
//# sourceMappingURL=movies.service.js.map