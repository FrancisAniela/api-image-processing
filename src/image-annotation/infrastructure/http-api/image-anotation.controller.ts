import { Controller, Post, Body, Get, HttpException, HttpStatus } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { AddImage, AddAnnotation, Annotation, ForManage, ImageAnnotation, Image } from "../../domain";
import { AddImageDto, AddImageAnnotationDto } from "../dtos/image-annotation.dto";
import { DtoToDomainMapper } from "../mappers";
import {
  ApiAddImage,
  ApiAddImages,
  ApiGetImages,
  ApiAddAnnotation,
  ApiAddAnnotations,
  ApiGetAnnotations
} from "./swagger";

@ApiTags('Image Annotation')
@Controller('image-annotation')
export class ImageAnotationController{
    
    constructor(private readonly imageAnotationService: ForManage){}

    @Post("/image")
    @ApiAddImage()
    async addImage(@Body() addImageDto: AddImageDto): Promise<Image> {
        try {
            return await this.imageAnotationService.addImage(
                DtoToDomainMapper.toAddImage(addImageDto)
            );
        } catch (error) {
            throw new HttpException(
                error.message || 'Failed to create image',
                HttpStatus.BAD_REQUEST
            );
        }
    }

    @Post("/images")
    @ApiAddImages()
    async addImages(@Body() addImagesDto: AddImageDto[]): Promise<number[]> {
        try {
            return await this.imageAnotationService.addImages(
                DtoToDomainMapper.toAddImageArray(addImagesDto)
            );
        } catch (error) {
            throw new HttpException(
                error.message || 'Failed to create images',
                HttpStatus.BAD_REQUEST
            );
        }
    }
    
    @Get("/images")
    @ApiGetImages()
    async getImagesAll(): Promise<ImageAnnotation[]> {
        return this.imageAnotationService.getImagesAll();
    }

    @Post("/annotation")
    @ApiAddAnnotation()
    async addAnnotation(@Body() addAnnotationDto: AddImageAnnotationDto): Promise<Annotation> {
        try {
            return await this.imageAnotationService.addAnnotation(
                DtoToDomainMapper.toAddAnnotation(addAnnotationDto)
            );
        } catch (error) {
            throw new HttpException(
                error.message || 'Failed to create annotation',
                HttpStatus.BAD_REQUEST
            );
        }
    }

    @Post("/annotations")
    @ApiAddAnnotations()
    async addAnnotations(@Body() addAnnotationsDto: AddImageAnnotationDto[]): Promise<number[]> {
        try {
            return await this.imageAnotationService.addAnnotations(
                DtoToDomainMapper.toAddAnnotationArray(addAnnotationsDto)
            );
        } catch (error) {
            throw new HttpException(
                error.message || 'Failed to create annotations',
                HttpStatus.BAD_REQUEST
            );
        }
    }

    @Get("/annotations")
    @ApiGetAnnotations()
    async getAnnotationsAll(): Promise<Annotation[]> {
        return this.imageAnotationService.getAnnotationsAll();
    }   
}