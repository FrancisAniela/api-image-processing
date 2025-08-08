import { AddAnnotation, AddImage, Annotation, Image, ImageAnnotation } from "../entities";

export abstract class ForManage {
 
    abstract addAnnotation(addAnnotation: AddAnnotation): Promise<Annotation>;
    abstract addAnnotations(addAnnotations: AddAnnotation[]): Promise<number[]>;
    abstract addImage(addImage: AddImage): Promise<Image>;
    abstract addImages(addImages: AddImage[]): Promise<number[]>;
    abstract getImagesAll(): Promise<ImageAnnotation[]>;
    abstract getAnnotationsAll(): Promise<Annotation[]>;

}