import { PrismaService } from "src/prisma-config";
import { ForImageQuery, Image, AddImage, ImageAnnotation } from "../../domain";
import { Injectable } from "@nestjs/common";
import { DatabaseToDomainMapper } from "../mappers";

@Injectable()
export class ImageRepository implements ForImageQuery{
    
    constructor(private readonly prisma: PrismaService){}

    async getImagesAll(): Promise<ImageAnnotation[]> {
        const images = await this.prisma.images.findMany({
            select: {
                id: true,
                name: true,
                description: true,
                path: true,
                origin: true,
                uuid: true,
                type: true,
                annotations: {
                    select: {
                        id: true,
                        name: true,
                        path: true    ,
                        description: true,
                        image_id: true,
                        origin: true,
                        type: true                  
                    }
                }
            }
        });
        return DatabaseToDomainMapper.toImageAnnotationArray(images);
    }

    async addImage(addImage: AddImage): Promise<Image> {
        const image = await this.prisma.images.create({
            data: {
                name: addImage.name,
                description: addImage.description,
                path: addImage.path,
                origin: addImage.origin,
                uuid: addImage.uuid,
                type: addImage.type,
            }
        });
        return DatabaseToDomainMapper.toImage(image);
    }

    async addImages(addImages: AddImage[]): Promise<number[]> {
        const createdImages = await this.prisma.images.createMany({
            data: addImages.map(addImage => ({
                name: addImage.name,
                description: addImage.description,
                path: addImage.path,
                origin: addImage.origin,
                uuid: addImage.uuid,
                type: addImage.type,
            }))
        });
        
        const lastImages = await this.prisma.images.findMany({
            select: { id: true },
            orderBy: { id: 'desc' },
            take: createdImages.count
        });
        
        return DatabaseToDomainMapper.extractIds(lastImages).reverse();
    }
}
