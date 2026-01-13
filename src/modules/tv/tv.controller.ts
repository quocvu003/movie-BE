import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { TvService } from './tv.service';

@Controller('tv')
export class TvController {
    constructor(private readonly tvService: TvService) { }

    @Get('popular')
    async getPopular(@Query('page') page = '1') {
        return this.tvService.getPopular(parseInt(page, 10));
    }

    @Get('top-rated')
    async getTopRated(@Query('page') page = '1') {
        return this.tvService.getTopRated(parseInt(page, 10));
    }

    @Get('airing-today')
    async getAiringToday(@Query('page') page = '1') {
        return this.tvService.getAiringToday(parseInt(page, 10));
    }

    @Get('on-the-air')
    async getOnTheAir(@Query('page') page = '1') {
        return this.tvService.getOnTheAir(parseInt(page, 10));
    }

    @Get('discover')
    async discover(@Query() params: any) {
        return this.tvService.discover(params);
    }

    @Get(':id')
    async getDetails(@Param('id', ParseIntPipe) id: number) {
        return this.tvService.getDetails(id);
    }

    @Get(':id/credits')
    async getCredits(@Param('id', ParseIntPipe) id: number) {
        return this.tvService.getCredits(id);
    }

    @Get(':id/videos')
    async getVideos(@Param('id', ParseIntPipe) id: number) {
        return this.tvService.getVideos(id);
    }

    @Get(':id/similar')
    async getSimilar(
        @Param('id', ParseIntPipe) id: number,
        @Query('page') page = '1',
    ) {
        return this.tvService.getSimilar(id, parseInt(page, 10));
    }
}
