import { DatabaseToDomainMapper } from './database-to-domain.mapper';
import { Annotation, Image } from '../../domain';

describe('DatabaseToDomainMapper', () => {
  describe('toAnnotation', () => {
    it('should convert Prisma annotation result to Annotation entity', () => {
      // Arrange
      const prismaResult = {
        id: 1,
        name: 'test-annotation',
        description: 'Test annotation description',
        path: '/path/to/annotation.json',
        image_id: 1,
        origin: 2
      };

      // Act
      const result = DatabaseToDomainMapper.toAnnotation(prismaResult);

      // Assert
      expect(result).toBeInstanceOf(Annotation);
      expect(result.id).toBe(prismaResult.id);
      expect(result.name).toBe(prismaResult.name);
      expect(result.description).toBe(prismaResult.description);
      expect(result.path).toBe(prismaResult.path);
      expect(result.image_id).toBe(prismaResult.image_id);
      expect(result.origin).toBe(prismaResult.origin);
    });

    it('should handle null values from database correctly', () => {
      // Arrange
      const prismaResult = {
        id: 1,
        name: null,
        description: null,
        path: null,
        image_id: null,
        origin: null
      };

      // Act
      const result = DatabaseToDomainMapper.toAnnotation(prismaResult);

      // Assert
      expect(result).toBeInstanceOf(Annotation);
      expect(result.id).toBe(1);
      // The mapper uses ! operator, so null values will be passed as null
      expect(result.name).toBeNull();
      expect(result.description).toBeNull();
      expect(result.path).toBeNull();
      expect(result.image_id).toBeNull();
      expect(result.origin).toBeNull();
    });
  });

  describe('toAnnotationArray', () => {
    it('should convert array of Prisma results to array of Annotation entities', () => {
      // Arrange
      const prismaResults = [
        {
          id: 1,
          name: 'annotation1',
          description: 'First annotation',
          path: '/path/to/annotation1.json',
          image_id: 1,
          origin: 1
        },
        {
          id: 2,
          name: 'annotation2',
          description: 'Second annotation',
          path: '/path/to/annotation2.json',
          image_id: 2,
          origin: 2
        }
      ];

      // Act
      const result = DatabaseToDomainMapper.toAnnotationArray(prismaResults);

      // Assert
      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(Annotation);
      expect(result[1]).toBeInstanceOf(Annotation);
      expect(result[0].id).toBe(1);
      expect(result[1].id).toBe(2);
      expect(result[0].name).toBe('annotation1');
      expect(result[1].name).toBe('annotation2');
    });

    it('should return empty array when input is empty', () => {
      // Act
      const result = DatabaseToDomainMapper.toAnnotationArray([]);

      // Assert
      expect(result).toEqual([]);
    });
  });

  describe('toImage', () => {
    it('should convert Prisma image result to Image entity', () => {
      // Arrange
      const prismaResult = {
        id: 1,
        name: 'test-image.jpg',
        description: 'Test image description',
        path: '/path/to/image.jpg',
        origin: 'test-origin',
        uuid: '123e4567-e89b-12d3-a456-426614174000',
        type: 1
      };

      // Act
      const result = DatabaseToDomainMapper.toImage(prismaResult);

      // Assert
      expect(result).toBeInstanceOf(Image);
      expect(result.id).toBe(prismaResult.id);
      expect(result.name).toBe(prismaResult.name);
      expect(result.description).toBe(prismaResult.description);
      expect(result.path).toBe(prismaResult.path);
      expect(result.origin).toBe(prismaResult.origin);
      expect(result.uuid).toBe(prismaResult.uuid);
      expect(result.type).toBe(prismaResult.type);
    });

    it('should handle null values from database correctly', () => {
      // Arrange
      const prismaResult = {
        id: 1,
        name: null,
        description: null,
        path: null,
        origin: null,
        uuid: null,
        type: 1
      };

      // Act
      const result = DatabaseToDomainMapper.toImage(prismaResult);

      // Assert
      expect(result).toBeInstanceOf(Image);
      expect(result.id).toBe(1);
      expect(result.name).toBeNull();
      expect(result.description).toBeNull();
      expect(result.path).toBeNull();
      expect(result.origin).toBeNull();
      expect(result.uuid).toBeNull();
      expect(result.type).toBe(1);
    });
  });

  describe('toImageArray', () => {
    it('should convert array of Prisma results to array of Image entities', () => {
      // Arrange
      const prismaResults = [
        {
          id: 1,
          name: 'image1.jpg',
          description: 'First image',
          path: '/path/to/image1.jpg',
          origin: 'origin1',
          uuid: '123e4567-e89b-12d3-a456-426614174001',
          type: 1
        },
        {
          id: 2,
          name: 'image2.jpg',
          description: 'Second image',
          path: '/path/to/image2.jpg',
          origin: 'origin2',
          uuid: '123e4567-e89b-12d3-a456-426614174002',
          type: 2
        }
      ];

      // Act
      const result = DatabaseToDomainMapper.toImageArray(prismaResults);

      // Assert
      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(Image);
      expect(result[1]).toBeInstanceOf(Image);
      expect(result[0].id).toBe(1);
      expect(result[1].id).toBe(2);
      expect(result[0].name).toBe('image1.jpg');
      expect(result[1].name).toBe('image2.jpg');
    });

    it('should return empty array when input is empty', () => {
      // Act
      const result = DatabaseToDomainMapper.toImageArray([]);

      // Assert
      expect(result).toEqual([]);
    });
  });

  describe('extractIds', () => {
    it('should extract IDs from array of objects with id property', () => {
      // Arrange
      const objects = [
        { id: 1, name: 'object1' },
        { id: 2, name: 'object2' },
        { id: 3, name: 'object3' }
      ];

      // Act
      const result = DatabaseToDomainMapper.extractIds(objects);

      // Assert
      expect(result).toEqual([1, 2, 3]);
    });

    it('should return empty array when input is empty', () => {
      // Act
      const result = DatabaseToDomainMapper.extractIds([]);

      // Assert
      expect(result).toEqual([]);
    });

    it('should work with different object types as long as they have id', () => {
      // Arrange
      const mixedObjects = [
        { id: 10, type: 'annotation', name: 'test' },
        { id: 20, type: 'image', path: '/test' },
        { id: 30, type: 'other', data: {} }
      ];

      // Act
      const result = DatabaseToDomainMapper.extractIds(mixedObjects);

      // Assert
      expect(result).toEqual([10, 20, 30]);
    });
  });
});
