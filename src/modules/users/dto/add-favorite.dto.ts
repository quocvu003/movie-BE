import { IsNotEmpty, IsNumber, IsString, IsOptional } from 'class-validator';

export class AddFavoriteDto {
    @IsNumber()
    tmdbId: number;

    @IsString()
    @IsNotEmpty()
    mediaType: string;

    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    posterPath?: string;

    @IsNumber()
    @IsOptional()
    voteAverage?: number;
}
