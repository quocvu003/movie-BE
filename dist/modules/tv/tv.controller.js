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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TvController = void 0;
const common_1 = require("@nestjs/common");
const tv_service_1 = require("./tv.service");
let TvController = class TvController {
    tvService;
    constructor(tvService) {
        this.tvService = tvService;
    }
    async getPopular(page = '1') {
        return this.tvService.getPopular(parseInt(page, 10));
    }
    async getTopRated(page = '1') {
        return this.tvService.getTopRated(parseInt(page, 10));
    }
    async getAiringToday(page = '1') {
        return this.tvService.getAiringToday(parseInt(page, 10));
    }
    async getOnTheAir(page = '1') {
        return this.tvService.getOnTheAir(parseInt(page, 10));
    }
    async discover(params) {
        return this.tvService.discover(params);
    }
    async getDetails(id) {
        return this.tvService.getDetails(id);
    }
    async getCredits(id) {
        return this.tvService.getCredits(id);
    }
    async getVideos(id) {
        return this.tvService.getVideos(id);
    }
    async getSimilar(id, page = '1') {
        return this.tvService.getSimilar(id, parseInt(page, 10));
    }
};
exports.TvController = TvController;
__decorate([
    (0, common_1.Get)('popular'),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "getPopular", null);
__decorate([
    (0, common_1.Get)('top-rated'),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "getTopRated", null);
__decorate([
    (0, common_1.Get)('airing-today'),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "getAiringToday", null);
__decorate([
    (0, common_1.Get)('on-the-air'),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "getOnTheAir", null);
__decorate([
    (0, common_1.Get)('discover'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "discover", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "getDetails", null);
__decorate([
    (0, common_1.Get)(':id/credits'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "getCredits", null);
__decorate([
    (0, common_1.Get)(':id/videos'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "getVideos", null);
__decorate([
    (0, common_1.Get)(':id/similar'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], TvController.prototype, "getSimilar", null);
exports.TvController = TvController = __decorate([
    (0, common_1.Controller)('tv'),
    __metadata("design:paramtypes", [tv_service_1.TvService])
], TvController);
//# sourceMappingURL=tv.controller.js.map