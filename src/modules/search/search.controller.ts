import { Controller, Get, Query } from '@nestjs/common';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
    constructor(private readonly searchService: SearchService) { }

    @Get()
    async searchMulti(
        @Query('query') query: string,
        @Query('page') page = '1',
    ) {
        return this.searchService.searchMulti(query, parseInt(page, 10));
    }

    @Get('movie')
    async searchMovies(
        @Query('query') query: string,
        @Query('page') page = '1',
    ) {
        return this.searchService.searchMovies(query, parseInt(page, 10));
    }

    @Get('tv')
    async searchTv(
        @Query('query') query: string,
        @Query('page') page = '1',
    ) {
        return this.searchService.searchTv(query, parseInt(page, 10));
    }
}
