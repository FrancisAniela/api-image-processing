import { AddImage, AddAnnotation } from "../../domain";
import { AddImageDto, AddImageAnnotationDto } from "../dtos/image-annotation.dto";

export class DtoToDomainMapper {
    
    static toAddImage(dto: AddImageDto): AddImage {
        return new AddImage(
            dto.name,
            dto.description,
            dto.path,
            dto.origin.toString(), // Convert number to string as expected by domain
            dto.uuid,
            dto.type
        );
    }

    static toAddImageArray(dtos: AddImageDto[]): AddImage[] {
        return dtos.map(dto => this.toAddImage(dto));
    }

    static toAddAnnotation(dto: AddImageAnnotationDto): AddAnnotation {
        return new AddAnnotation(
            dto.name,
            dto.description,
            dto.path,
            dto.image_id,
            dto.origin,
            dto.type
        );
    }

    static toAddAnnotationArray(dtos: AddImageAnnotationDto[]): AddAnnotation[] {
        return dtos.map(dto => this.toAddAnnotation(dto));
    }
}
