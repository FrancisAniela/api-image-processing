import { AddImage, Image, ImageAnnotation } from "../entities";

export abstract class ForImageQuery {

    abstract getImagesAll(): Promise<ImageAnnotation[]>;
    abstract addImage(addImage: AddImage): Promise<Image>;
    abstract addImages(addImage: AddImage[]): Promise<number[]>;
}
