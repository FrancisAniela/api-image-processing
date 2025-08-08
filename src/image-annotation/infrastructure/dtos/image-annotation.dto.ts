import { IsNumber, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class AddImageAnnotationDto {
    
    @ApiProperty({description: 'Name of the annotation'})
    @IsString()
    name: string;
    @ApiProperty({description: 'Description of the annotation'})
    @IsString()
    description: string;
    @ApiProperty({description: 'Path of the annotation'})
    @IsString()
    path: string;
    @ApiProperty({description: 'Image id of the annotation'})
    @IsNumber()
    image_id: number;
    @ApiProperty({description: 'Origin of the annotation'})
    @IsNumber()
    origin: number;
    @ApiProperty({description: 'Type of the annotation'})
    @IsString()
    type: string;
}

export class AddImageDto {
    @ApiProperty({description: 'Name of the image'})
    @IsString()
    name: string;
    @ApiProperty({description: 'Description of the image'})
    @IsString()
    description: string;
    @ApiProperty({description: 'Path of the image'})
    @IsString()
    path: string;
    @ApiProperty({description: 'Origin of the image'})
    @IsNumber()
    origin: number;
    @ApiProperty({description: 'UUID of the image'})
    @IsString()
    uuid: string;
    @ApiProperty({description: 'Type of the image'})
    @IsNumber()
    type: number; 
}

