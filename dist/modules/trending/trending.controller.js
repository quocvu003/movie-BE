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
exports.TrendingController = void 0;
const common_1 = require("@nestjs/common");
const trending_service_1 = require("./trending.service");
let TrendingController = class TrendingController {
    trendingService;
    constructor(trendingService) {
        this.trendingService = trendingService;
    }
    async getTrending(mediaType, timeWindow, page = '1') {
        return this.trendingService.getTrending(mediaType, timeWindow, parseInt(page, 10));
    }
};
exports.TrendingController = TrendingController;
__decorate([
    (0, common_1.Get)(':mediaType/:timeWindow'),
    __param(0, (0, common_1.Param)('mediaType')),
    __param(1, (0, common_1.Param)('timeWindow')),
    __param(2, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TrendingController.prototype, "getTrending", null);
exports.TrendingController = TrendingController = __decorate([
    (0, common_1.Controller)('trending'),
    __metadata("design:paramtypes", [trending_service_1.TrendingService])
], TrendingController);
//# sourceMappingURL=trending.controller.js.map