import { DtoToDomainMapper } from './dto-to-domain.mapper';
import { AddImageDto, AddImageAnnotationDto } from '../dtos/image-annotation.dto';
import { AddImage, AddAnnotation } from '../../domain';

describe('DtoToDomainMapper', () => {
  describe('toAddImage', () => {
    it('should convert AddImageDto to AddImage correctly', () => {
      // Arrange
      const dto: AddImageDto = {
        name: 'test-image.jpg',
        description: 'Test image description',
        path: '/path/to/image.jpg',
        origin: 1,
        uuid: '123e4567-e89b-12d3-a456-426614174000',
        type: 2
      };

      // Act
      const result = DtoToDomainMapper.toAddImage(dto);

      // Assert
      expect(result).toBeInstanceOf(AddImage);
      expect(result.name).toBe(dto.name);
      expect(result.description).toBe(dto.description);
      expect(result.path).toBe(dto.path);
      expect(result.origin).toBe(dto.origin.toString()); // Converted to string
      expect(result.uuid).toBe(dto.uuid);
      expect(result.type).toBe(dto.type);
    });

    it('should handle origin number to string conversion', () => {
      // Arrange
      const dto: AddImageDto = {
        name: 'test.jpg',
        description: 'test',
        path: '/test.jpg',
        origin: 123,
        uuid: '123e4567-e89b-12d3-a456-426614174000',
        type: 1
      };

      // Act
      const result = DtoToDomainMapper.toAddImage(dto);

      // Assert
      expect(result.origin).toBe('123');
      expect(typeof result.origin).toBe('string');
    });
  });

  describe('toAddImageArray', () => {
    it('should convert array of AddImageDto to array of AddImage', () => {
      // Arrange
      const dtos: AddImageDto[] = [
        {
          name: 'image1.jpg',
          description: 'First image',
          path: '/path/to/image1.jpg',
          origin: 1,
          uuid: '123e4567-e89b-12d3-a456-426614174001',
          type: 1
        },
        {
          name: 'image2.jpg',
          description: 'Second image',
          path: '/path/to/image2.jpg',
          origin: 2,
          uuid: '123e4567-e89b-12d3-a456-426614174002',
          type: 2
        }
      ];

      // Act
      const result = DtoToDomainMapper.toAddImageArray(dtos);

      // Assert
      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(AddImage);
      expect(result[1]).toBeInstanceOf(AddImage);
      expect(result[0].name).toBe('image1.jpg');
      expect(result[1].name).toBe('image2.jpg');
    });

    it('should return empty array when input is empty', () => {
      // Act
      const result = DtoToDomainMapper.toAddImageArray([]);

      // Assert
      expect(result).toEqual([]);
    });
  });

  describe('toAddAnnotation', () => {
    it('should convert AddImageAnnotationDto to AddAnnotation correctly', () => {
      // Arrange
      const dto: AddImageAnnotationDto = {
        name: 'test-annotation',
        description: 'Test annotation description',
        path: '/path/to/annotation.json',
        image_id: 1,
        origin: 2
      };

      // Act
      const result = DtoToDomainMapper.toAddAnnotation(dto);

      // Assert
      expect(result).toBeInstanceOf(AddAnnotation);
      expect(result.name).toBe(dto.name);
      expect(result.description).toBe(dto.description);
      expect(result.path).toBe(dto.path);
      expect(result.image_id).toBe(dto.image_id);
      expect(result.origin).toBe(dto.origin);
    });
  });

  describe('toAddAnnotationArray', () => {
    it('should convert array of AddImageAnnotationDto to array of AddAnnotation', () => {
      // Arrange
      const dtos: AddImageAnnotationDto[] = [
        {
          name: 'annotation1',
          description: 'First annotation',
          path: '/path/to/annotation1.json',
          image_id: 1,
          origin: 1
        },
        {
          name: 'annotation2',
          description: 'Second annotation',
          path: '/path/to/annotation2.json',
          image_id: 2,
          origin: 2
        }
      ];

      // Act
      const result = DtoToDomainMapper.toAddAnnotationArray(dtos);

      // Assert
      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(AddAnnotation);
      expect(result[1]).toBeInstanceOf(AddAnnotation);
      expect(result[0].name).toBe('annotation1');
      expect(result[1].name).toBe('annotation2');
      expect(result[0].image_id).toBe(1);
      expect(result[1].image_id).toBe(2);
    });

    it('should return empty array when input is empty', () => {
      // Act
      const result = DtoToDomainMapper.toAddAnnotationArray([]);

      // Assert
      expect(result).toEqual([]);
    });
  });
});
