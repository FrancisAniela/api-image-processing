export class UUID {
    private readonly _value: string;

    constructor(uuid: string) {
        this.validate(uuid);
        this._value = uuid.trim();
    }

    get value(): string {
        return this._value;
    }

    private validate(uuid: string): void {
        if (!uuid || !uuid.trim()) {
            throw new Error('UUID cannot be empty');
        }

        // Validar formato UUID v4
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        
        if (!uuidRegex.test(uuid.trim())) {
            throw new Error('Invalid UUID format');
        }
    }

    equals(other: UUID): boolean {
        return this._value === other._value;
    }

    toString(): string {
        return this._value;
    }

    static generate(): UUID {
        // Generar UUID v4 simple
        const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
        
        return new UUID(uuid);
    }
}
