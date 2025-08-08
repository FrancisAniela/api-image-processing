import { ForAnnotationQuery } from "../../domain";
import { PrismaService } from "src/prisma-config";
import { Annotation, AddAnnotation } from "../../domain";
import { Injectable } from "@nestjs/common";
import { DatabaseToDomainMapper } from "../mappers";

@Injectable()
export class AnnotationRepository implements ForAnnotationQuery{
    constructor(private readonly prisma: PrismaService){}

    async addAnnotations(addAnnotations: AddAnnotation[]): Promise<number[]> {
        const createdAnnotations = await this.prisma.annotations.createMany({
            data: addAnnotations.map(annotation => ({
                name: annotation.name,
                description: annotation.description,
                path: annotation.path,
                image_id: annotation.image_id,
                origin: annotation.origin,
                type: annotation.type
            }))
        });

        const lastAnnotations = await this.prisma.annotations.findMany({
            select: { id: true },
            orderBy: { id: 'desc' },
            take: createdAnnotations.count
        });

        return DatabaseToDomainMapper.extractIds(lastAnnotations);
    }

    async getAnnotationsAll(): Promise<Annotation[]> {
        const annotations = await this.prisma.annotations.findMany({
            select: {
                id: true,
                name: true,
                description: true,
                path: true,
                image_id: true,
                origin: true,
                type: true
            }
        });
        return DatabaseToDomainMapper.toAnnotationArray(annotations);
    }

    async addAnnotation(addAnnotation: AddAnnotation): Promise<Annotation> {
        const annotation = await this.prisma.annotations.create({
            data: {
                name: addAnnotation.name,
                description: addAnnotation.description,
                path: addAnnotation.path,
                image_id: addAnnotation.image_id,
                origin: addAnnotation.origin,
            }
        });
        return DatabaseToDomainMapper.toAnnotation(annotation);
    }
}