import { IsOptional, IsString } from "class-validator";

export class FilterCidadeDto{
    @IsOptional()
    @IsString()
    nome?: string;
    
}