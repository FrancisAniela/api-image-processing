import { Annotation, AddAnnotation } from "../entities";

export abstract class ForAnnotationQuery {
    abstract getAnnotationsAll(): Promise<Annotation[]>;
    abstract addAnnotation(addAnnotation: AddAnnotation): Promise<Annotation>;
    abstract addAnnotations(addAnnotation: AddAnnotation[]): Promise<number[]>;
}
