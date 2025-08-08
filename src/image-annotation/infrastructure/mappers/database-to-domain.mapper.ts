import { Annotation, Image, ImageAnnotation } from "../../domain";

type PrismaAnnotationResult = {
    id: number;
    name: string | null;
    description: string | null;
    path: string | null;
    image_id: number | null;
    origin: number | null;
    type: string | null;
};



type PrismaImageResult = {
    id: number;
    name: string | null;
    description: string | null;
    path: string | null;
    origin: string | null;
    uuid: string | null;
    type: number;
    annotations?: PrismaAnnotationResult[];
};

export class DatabaseToDomainMapper {
    
    static toAnnotation(prismaResult: PrismaAnnotationResult): Annotation {
        return new Annotation(
            prismaResult.id,
            prismaResult.name!,
            prismaResult.description!,
            prismaResult.path!,
            prismaResult.image_id!,
            prismaResult.origin!,
            prismaResult.type!
        );
    }

    static toAnnotationArray(prismaResults: PrismaAnnotationResult[]): Annotation[] {
        return prismaResults.map(result => this.toAnnotation(result));
    }

    static toImage(prismaResult: PrismaImageResult): Image {
        return new Image(
            prismaResult.id,
            prismaResult.name!,
            prismaResult.description!,
            prismaResult.path!,
            prismaResult.origin!,
            prismaResult.uuid!,
            prismaResult.type
        );
    }

    static toImageAnnotation(prismaResult: PrismaImageResult): ImageAnnotation {
        return new ImageAnnotation(
            prismaResult.id,
            prismaResult.name!,
            prismaResult.description!,
            prismaResult.path!,
            prismaResult.origin!,
            prismaResult.uuid!,
            prismaResult.type,
            this.toAnnotationArray(prismaResult.annotations!)
        );
    }


    static toImageAnnotationArray(prismaResults: PrismaImageResult[]): ImageAnnotation[] {
        return prismaResults.map(result => this.toImageAnnotation(result));
    }

    static toImageArray(prismaResults: PrismaImageResult[]): Image[] {
        return prismaResults.map(result => this.toImage(result));
    }

    static extractIds<T extends { id: number }>(results: T[]): number[] {
        return results.map(result => result.id);
    }
}
