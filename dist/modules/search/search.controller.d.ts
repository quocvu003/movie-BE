import { SearchService } from './search.service';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    searchMulti(query: string, page?: string): Promise<any>;
    searchMovies(query: string, page?: string): Promise<any>;
    searchTv(query: string, page?: string): Promise<any>;
}
