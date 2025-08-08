import { Annotation } from "./annotation.entity";

export class AddImage{
    name: string;
    description: string;
    path: string;
    origin: string;
    uuid: string;
    type: number;
    constructor(name: string, description: string, path: string, origin: string, uuid: string, type: number){
        this.name = name;
        this.description = description;
        this.path = path;
        this.origin = origin;
        this.uuid = uuid;
        this.type = type;
    }
}

export class Image extends AddImage{
    id: number;
    constructor(id: number, name: string, description: string, path: string, origin: string, uuid: string, type: number){
        super(name, description, path, origin, uuid, type);
        this.id = id;
    }
}

export class ImageAnnotation extends Image{
    annotations: Annotation[] | null;
    constructor(id: number, name: string, description: string, path: string, origin: string, uuid: string, type: number, annotations: Annotation[] | null){
        super(id, name, description, path, origin, uuid, type);
        this.annotations = annotations;
    }
}