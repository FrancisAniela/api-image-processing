export abstract class DomainException extends Error {
    abstract readonly code: string;
    
    constructor(message: string) {
        super(message);
        this.name = this.constructor.name;
    }
}

export class InvalidImageDataException extends DomainException {
    readonly code = 'INVALID_IMAGE_DATA';
    
    constructor(field: string, value?: any) {
        super(`Invalid image data: ${field}${value ? ` (${value})` : ''}`);
    }
}

export class InvalidAnnotationDataException extends DomainException {
    readonly code = 'INVALID_ANNOTATION_DATA';
    
    constructor(field: string, value?: any) {
        super(`Invalid annotation data: ${field}${value ? ` (${value})` : ''}`);
    }
}

export class EmptyCollectionException extends DomainException {
    readonly code = 'EMPTY_COLLECTION';
    
    constructor(collectionName: string) {
        super(`Cannot process empty ${collectionName} collection`);
    }
}

export class ImageNotFoundForAnnotationException extends DomainException {
    readonly code = 'IMAGE_NOT_FOUND_FOR_ANNOTATION';
    
    constructor(imageId: number) {
        super(`Image with ID ${imageId} not found for annotation`);
    }
}
