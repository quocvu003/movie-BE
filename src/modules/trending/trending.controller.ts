import { Controller, Get, Param, Query } from '@nestjs/common';
import { TrendingService } from './trending.service';

@Controller('trending')
export class TrendingController {
    constructor(private readonly trendingService: TrendingService) { }

    @Get(':mediaType/:timeWindow')
    async getTrending(
        @Param('mediaType') mediaType: string,
        @Param('timeWindow') timeWindow: string,
        @Query('page') page = '1',
    ) {
        return this.trendingService.getTrending(mediaType, timeWindow, parseInt(page, 10));
    }
}
