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
exports.TvService = void 0;
const common_1 = require("@nestjs/common");
const tmdb_service_1 = require("../tmdb/tmdb.service");
let TvService = class TvService {
    tmdbService;
    constructor(tmdbService) {
        this.tmdbService = tmdbService;
    }
    async getPopular(page) {
        return this.tmdbService.getPopularTv(page);
    }
    async getTopRated(page) {
        return this.tmdbService.getTopRatedTv(page);
    }
    async getAiringToday(page) {
        return this.tmdbService.getAiringTodayTv(page);
    }
    async getOnTheAir(page) {
        return this.tmdbService.getOnTheAirTv(page);
    }
    async getDetails(id) {
        return this.tmdbService.getTvDetails(id);
    }
    async getCredits(id) {
        return this.tmdbService.getTvCredits(id);
    }
    async getVideos(id) {
        return this.tmdbService.getTvVideos(id);
    }
    async getSimilar(id, page) {
        return this.tmdbService.getSimilarTv(id, page);
    }
    async discover(params) {
        return this.tmdbService.discoverTv(params);
    }
};
exports.TvService = TvService;
exports.TvService = TvService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tmdb_service_1.TmdbService])
], TvService);
//# sourceMappingURL=tv.service.js.map