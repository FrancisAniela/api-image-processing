export class ImagePath {
    private readonly _value: string;

    constructor(path: string) {
        this.validate(path);
        this._value = path.trim();
    }

    get value(): string {
        return this._value;
    }

    private validate(path: string): void {
        if (!path || !path.trim()) {
            throw new Error('Image path cannot be empty');
        }

        if (path.length > 500) {
            throw new Error('Image path cannot exceed 500 characters');
        }

        // Validar formato básico de path
        const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'];
        const hasValidExtension = validExtensions.some(ext => 
            path.toLowerCase().endsWith(ext)
        );

        if (!hasValidExtension) {
            throw new Error('Image path must have a valid image extension');
        }
    }

    equals(other: ImagePath): boolean {
        return this._value === other._value;
    }

    toString(): string {
        return this._value;
    }
}
