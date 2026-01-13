import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TmdbService } from './tmdb.service';

@Global()
@Module({
    imports: [ConfigModule],
    providers: [TmdbService],
    exports: [TmdbService],
})
export class TmdbModule { }
