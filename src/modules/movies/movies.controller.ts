import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
    constructor(private readonly moviesService: MoviesService) { }

    @Get('popular')
    async getPopular(@Query('page') page = '1') {
        return this.moviesService.getPopular(parseInt(page, 10));
    }

    @Get('top-rated')
    async getTopRated(@Query('page') page = '1') {
        return this.moviesService.getTopRated(parseInt(page, 10));
    }

    @Get('now-playing')
    async getNowPlaying(@Query('page') page = '1') {
        return this.moviesService.getNowPlaying(parseInt(page, 10));
    }

    @Get('upcoming')
    async getUpcoming(@Query('page') page = '1') {
        return this.moviesService.getUpcoming(parseInt(page, 10));
    }

    @Get('discover')
    async discover(@Query() params: any) {
        return this.moviesService.discover(params);
    }

    @Get(':id')
    async getDetails(@Param('id', ParseIntPipe) id: number) {
        return this.moviesService.getDetails(id);
    }

    @Get(':id/credits')
    async getCredits(@Param('id', ParseIntPipe) id: number) {
        return this.moviesService.getCredits(id);
    }

    @Get(':id/videos')
    async getVideos(@Param('id', ParseIntPipe) id: number) {
        return this.moviesService.getVideos(id);
    }

    @Get(':id/similar')
    async getSimilar(
        @Param('id', ParseIntPipe) id: number,
        @Query('page') page = '1',
    ) {
        return this.moviesService.getSimilar(id, parseInt(page, 10));
    }

    @Get(':id/recommendations')
    async getRecommendations(
        @Param('id', ParseIntPipe) id: number,
        @Query('page') page = '1',
    ) {
        return this.moviesService.getRecommendations(id, parseInt(page, 10));
    }
}
