import { Test, TestingModule } from '@nestjs/testing';
import { ManageUseCaseService } from './manage-use-case.service';
import { ForAnnotationQuery, ForImageQuery, AddAnnotation, AddImage, Annotation, Image } from '../../domain';

describe('ManageUseCaseService', () => {
  let service: ManageUseCaseService;
  let mockAnnotationQuery: jest.Mocked<ForAnnotationQuery>;
  let mockImageQuery: jest.Mocked<ForImageQuery>;

  // Test data
  const mockAddImage: AddImage = {
    name: 'test-image.jpg',
    description: 'Test image description',
    path: '/path/to/test-image.jpg',
    origin: 'test-origin',
    uuid: '123e4567-e89b-12d3-a456-426614174000',
    type: 1
  };

  const mockImage: Image = {
    id: 1,
    name: 'test-image.jpg',
    description: 'Test image description',
    path: '/path/to/test-image.jpg',
    origin: 'test-origin',
    uuid: '123e4567-e89b-12d3-a456-426614174000',
    type: 1
  };

  const mockAddAnnotation: AddAnnotation = {
    name: 'test-annotation',
    description: 'Test annotation description',
    path: '/path/to/annotation.json',
    image_id: 1,
    origin: 1,
    type: 'tipo 1'
  };

  const mockAnnotation: Annotation = {
    id: 1,
    name: 'test-annotation',
    description: 'Test annotation description',
    path: '/path/to/annotation.json',
    image_id: 1,
    origin: 1,
    type: 'tipo 1'
  };

  beforeEach(async () => {
    // Create mocks
    mockAnnotationQuery = {
      addAnnotation: jest.fn(),
      addAnnotations: jest.fn(),
      getAnnotationsAll: jest.fn(),
    };

    mockImageQuery = {
      addImage: jest.fn(),
      addImages: jest.fn(),
      getImagesAll: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ManageUseCaseService,
        {
          provide: ForAnnotationQuery,
          useValue: mockAnnotationQuery,
        },
        {
          provide: ForImageQuery,
          useValue: mockImageQuery,
        },
      ],
    }).compile();

    service = module.get<ManageUseCaseService>(ManageUseCaseService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('addImage', () => {
    it('should add a valid image successfully', async () => {
      // Arrange
      mockImageQuery.addImage.mockResolvedValue(mockImage);

      // Act
      const result = await service.addImage(mockAddImage);

      // Assert
      expect(result).toEqual(mockImage);
      expect(mockImageQuery.addImage).toHaveBeenCalledWith(mockAddImage);
      expect(mockImageQuery.addImage).toHaveBeenCalledTimes(1);
    });

    it('should throw error when image name is empty', async () => {
      // Arrange
      const invalidImage = { ...mockAddImage, name: '' };

      // Act & Assert
      await expect(service.addImage(invalidImage)).rejects.toThrow('Image name is required');
      expect(mockImageQuery.addImage).not.toHaveBeenCalled();
    });

    it('should throw error when image name is only whitespace', async () => {
      // Arrange
      const invalidImage = { ...mockAddImage, name: '   ' };

      // Act & Assert
      await expect(service.addImage(invalidImage)).rejects.toThrow('Image name is required');
      expect(mockImageQuery.addImage).not.toHaveBeenCalled();
    });

    it('should throw error when image path is empty', async () => {
      // Arrange
      const invalidImage = { ...mockAddImage, path: '' };

      // Act & Assert
      await expect(service.addImage(invalidImage)).rejects.toThrow('Image path is required');
      expect(mockImageQuery.addImage).not.toHaveBeenCalled();
    });

    it('should throw error when image UUID is empty', async () => {
      // Arrange
      const invalidImage = { ...mockAddImage, uuid: '' };

      // Act & Assert
      await expect(service.addImage(invalidImage)).rejects.toThrow('Image UUID is required');
      expect(mockImageQuery.addImage).not.toHaveBeenCalled();
    });
  });

  describe('addImages', () => {
    it('should add multiple valid images successfully', async () => {
      // Arrange
      const images = [mockAddImage, { ...mockAddImage, name: 'image2.jpg' }];
      const expectedIds = [1, 2];
      mockImageQuery.addImages.mockResolvedValue(expectedIds);

      // Act
      const result = await service.addImages(images);

      // Assert
      expect(result).toEqual(expectedIds);
      expect(mockImageQuery.addImages).toHaveBeenCalledWith(images);
      expect(mockImageQuery.addImages).toHaveBeenCalledTimes(1);
    });

    it('should throw error when images array is empty', async () => {
      // Act & Assert
      await expect(service.addImages([])).rejects.toThrow('Cannot add empty images array');
      expect(mockImageQuery.addImages).not.toHaveBeenCalled();
    });

    it('should throw error when images array is null', async () => {
      // Act & Assert
      await expect(service.addImages(null as any)).rejects.toThrow('Cannot add empty images array');
      expect(mockImageQuery.addImages).not.toHaveBeenCalled();
    });

    it('should throw error when one image in array is invalid', async () => {
      // Arrange
      const invalidImages = [mockAddImage, { ...mockAddImage, name: '' }];

      // Act & Assert
      await expect(service.addImages(invalidImages)).rejects.toThrow('Image name is required');
      expect(mockImageQuery.addImages).not.toHaveBeenCalled();
    });
  });

  describe('addAnnotation', () => {
    it('should add a valid annotation successfully', async () => {
      // Arrange
      mockAnnotationQuery.addAnnotation.mockResolvedValue(mockAnnotation);

      // Act
      const result = await service.addAnnotation(mockAddAnnotation);

      // Assert
      expect(result).toEqual(mockAnnotation);
      expect(mockAnnotationQuery.addAnnotation).toHaveBeenCalledWith(mockAddAnnotation);
      expect(mockAnnotationQuery.addAnnotation).toHaveBeenCalledTimes(1);
    });

    it('should throw error when annotation name is empty', async () => {
      // Arrange
      const invalidAnnotation = { ...mockAddAnnotation, name: '' };

      // Act & Assert
      await expect(service.addAnnotation(invalidAnnotation)).rejects.toThrow('Annotation name is required');
      expect(mockAnnotationQuery.addAnnotation).not.toHaveBeenCalled();
    });

    it('should throw error when annotation path is empty', async () => {
      // Arrange
      const invalidAnnotation = { ...mockAddAnnotation, path: '' };

      // Act & Assert
      await expect(service.addAnnotation(invalidAnnotation)).rejects.toThrow('Annotation path is required');
      expect(mockAnnotationQuery.addAnnotation).not.toHaveBeenCalled();
    });

    it('should throw error when image_id is invalid', async () => {
      // Arrange
      const invalidAnnotation = { ...mockAddAnnotation, image_id: 0 };

      // Act & Assert
      await expect(service.addAnnotation(invalidAnnotation)).rejects.toThrow('Valid image_id is required');
      expect(mockAnnotationQuery.addAnnotation).not.toHaveBeenCalled();
    });

    it('should throw error when image_id is negative', async () => {
      // Arrange
      const invalidAnnotation = { ...mockAddAnnotation, image_id: -1 };

      // Act & Assert
      await expect(service.addAnnotation(invalidAnnotation)).rejects.toThrow('Valid image_id is required');
      expect(mockAnnotationQuery.addAnnotation).not.toHaveBeenCalled();
    });
  });

  describe('addAnnotations', () => {
    it('should add multiple valid annotations successfully', async () => {
      // Arrange
      const annotations = [mockAddAnnotation, { ...mockAddAnnotation, name: 'annotation2' }];
      const expectedIds = [1, 2];
      mockAnnotationQuery.addAnnotations.mockResolvedValue(expectedIds);

      // Act
      const result = await service.addAnnotations(annotations);

      // Assert
      expect(result).toEqual(expectedIds);
      expect(mockAnnotationQuery.addAnnotations).toHaveBeenCalledWith(annotations);
      expect(mockAnnotationQuery.addAnnotations).toHaveBeenCalledTimes(1);
    });

    it('should throw error when annotations array is empty', async () => {
      // Act & Assert
      await expect(service.addAnnotations([])).rejects.toThrow('Cannot add empty annotations array');
      expect(mockAnnotationQuery.addAnnotations).not.toHaveBeenCalled();
    });

    it('should throw error when annotations array is null', async () => {
      // Act & Assert
      await expect(service.addAnnotations(null as any)).rejects.toThrow('Cannot add empty annotations array');
      expect(mockAnnotationQuery.addAnnotations).not.toHaveBeenCalled();
    });

    it('should throw error when annotation has invalid image_id', async () => {
      // Arrange
      const invalidAnnotations = [mockAddAnnotation, { ...mockAddAnnotation, image_id: 0 }];

      // Act & Assert
      await expect(service.addAnnotations(invalidAnnotations)).rejects.toThrow('All annotations must have a valid image_id');
      expect(mockAnnotationQuery.addAnnotations).not.toHaveBeenCalled();
    });

    it('should throw error when multiple annotations have invalid image_id', async () => {
      // Arrange
      const invalidAnnotations = [
        { ...mockAddAnnotation, image_id: 0 },
        { ...mockAddAnnotation, image_id: -1 }
      ];

      // Act & Assert
      await expect(service.addAnnotations(invalidAnnotations)).rejects.toThrow('All annotations must have a valid image_id');
      expect(mockAnnotationQuery.addAnnotations).not.toHaveBeenCalled();
    });
  });

  describe('getImagesAll', () => {
    it('should return all images sorted by name', async () => {
      // Arrange
      const unsortedImages = [
        { ...mockImage, id: 2, name: 'zebra.jpg', annotations: [] },
        { ...mockImage, id: 1, name: 'apple.jpg', annotations: [] },
        { ...mockImage, id: 3, name: 'banana.jpg', annotations: [] }
      ];
      const expectedSortedImages = [
        { ...mockImage, id: 1, name: 'apple.jpg', annotations: [] },
        { ...mockImage, id: 3, name: 'banana.jpg', annotations: [] },
        { ...mockImage, id: 2, name: 'zebra.jpg', annotations: [] }
      ];
      mockImageQuery.getImagesAll.mockResolvedValue(unsortedImages);

      // Act
      const result = await service.getImagesAll();

      // Assert
      expect(result).toEqual(expectedSortedImages);
      expect(mockImageQuery.getImagesAll).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no images exist', async () => {
      // Arrange
      mockImageQuery.getImagesAll.mockResolvedValue([]);

      // Act
      const result = await service.getImagesAll();

      // Assert
      expect(result).toEqual([]);
      expect(mockImageQuery.getImagesAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('getAnnotationsAll', () => {
    it('should return all annotations sorted by image_id and then by name', async () => {
      // Arrange
      const unsortedAnnotations = [
        { ...mockAnnotation, id: 1, name: 'zebra-annotation', image_id: 2 },
        { ...mockAnnotation, id: 2, name: 'apple-annotation', image_id: 1 },
        { ...mockAnnotation, id: 3, name: 'banana-annotation', image_id: 2 },
        { ...mockAnnotation, id: 4, name: 'cherry-annotation', image_id: 1 }
      ];
      const expectedSortedAnnotations = [
        { ...mockAnnotation, id: 2, name: 'apple-annotation', image_id: 1 },
        { ...mockAnnotation, id: 4, name: 'cherry-annotation', image_id: 1 },
        { ...mockAnnotation, id: 3, name: 'banana-annotation', image_id: 2 },
        { ...mockAnnotation, id: 1, name: 'zebra-annotation', image_id: 2 }
      ];
      mockAnnotationQuery.getAnnotationsAll.mockResolvedValue(unsortedAnnotations);

      // Act
      const result = await service.getAnnotationsAll();

      // Assert
      expect(result).toEqual(expectedSortedAnnotations);
      expect(mockAnnotationQuery.getAnnotationsAll).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no annotations exist', async () => {
      // Arrange
      mockAnnotationQuery.getAnnotationsAll.mockResolvedValue([]);

      // Act
      const result = await service.getAnnotationsAll();

      // Assert
      expect(result).toEqual([]);
      expect(mockAnnotationQuery.getAnnotationsAll).toHaveBeenCalledTimes(1);
    });
  });
});
