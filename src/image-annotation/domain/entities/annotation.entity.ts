export class AddAnnotation{
    name: string;
    description: string;
    path: string;
    image_id: number;
    origin: number;
    type: string;
    constructor(name: string, description: string, path: string, image_id: number, origin: number, type: string){
        this.name = name;
        this.description = description;
        this.path = path;
        this.image_id = image_id;
        this.origin = origin;
        this.type = type;
    }
}

export class Annotation extends AddAnnotation {
    id: number;

    constructor(id: number, name: string, description: string, path: string, image_id: number, origin:  number, type: string){
        super(name, description, path, image_id, origin, type);
        this.id = id;
    }
}







