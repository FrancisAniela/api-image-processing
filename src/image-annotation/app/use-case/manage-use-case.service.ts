import {
    AddAnnotation, Annotation, AddImage, Image,
    ForManage, ForAnnotationQuery, ForImageQuery,
    ImageAnnotation
} from "../../domain";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ManageUseCaseService implements ForManage {

    constructor(
        private readonly annotationQuery: ForAnnotationQuery,
        private readonly imageQuery: ForImageQuery
    ) { }

    
    async addAnnotations(addAnnotations: AddAnnotation[]): Promise<number[]> {
  
        if (!addAnnotations || addAnnotations.length === 0) {
            throw new Error('Cannot add empty annotations array');
        }
        const invalidAnnotations = addAnnotations.filter(annotation => 
            !annotation.image_id || annotation.image_id <= 0
        );
        
        if (invalidAnnotations.length > 0) {
            throw new Error('All annotations must have a valid image_id');
        }

        return this.annotationQuery.addAnnotations(addAnnotations);
    }

    async addAnnotation(addAnnotation: AddAnnotation): Promise<Annotation> {

        this.validateAnnotation(addAnnotation);
        
        return this.annotationQuery.addAnnotation(addAnnotation);
    }

    async addImage(addImage: AddImage): Promise<Image> {
   
        this.validateImage(addImage);
        
        return this.imageQuery.addImage(addImage);
    }

    async addImages(addImages: AddImage[]): Promise<number[]> {

        if (!addImages || addImages.length === 0) {
            throw new Error('Cannot add empty images array');
        }


        addImages.forEach(image => this.validateImage(image));
        
        return this.imageQuery.addImages(addImages);
    }

    async getImagesAll(): Promise<ImageAnnotation[]> {
        const images = await this.imageQuery.getImagesAll();
        

        return images.sort((a, b) => a.name.localeCompare(b.name));
    }

    async getAnnotationsAll(): Promise<Annotation[]> {
        const annotations = await this.annotationQuery.getAnnotationsAll();
        
        return annotations.sort((a, b) => {
            if (a.image_id !== b.image_id) {
                return a.image_id - b.image_id;
            }
            return a.name.localeCompare(b.name);
        });
    }

    private validateAnnotation(annotation: AddAnnotation): void {
        if (!annotation.name?.trim()) {
            throw new Error('Annotation name is required');
        }
        if (!annotation.path?.trim()) {
            throw new Error('Annotation path is required');
        }
        if (!annotation.image_id || annotation.image_id <= 0) {
            throw new Error('Valid image_id is required');
        }
    }

    private validateImage(image: AddImage): void {
        if (!image.name?.trim()) {
            throw new Error('Image name is required');
        }
        if (!image.path?.trim()) {
            throw new Error('Image path is required');
        }
        if (!image.uuid?.trim()) {
            throw new Error('Image UUID is required');
        }
    }
}