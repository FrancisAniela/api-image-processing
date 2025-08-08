import { Test, TestingModule } from '@nestjs/testing';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ImageAnotationController } from './image-anotation.controller';
import { ForManage, AddImage, AddAnnotation, Image, Annotation, ImageAnnotation } from '../../domain';
import { AddImageDto, AddImageAnnotationDto } from '../dtos/image-annotation.dto';

describe('ImageAnotationController', () => {
  let controller: ImageAnotationController;
  let mockManageService: jest.Mocked<ForManage>;

  // Test data
  const mockAddImageDto: AddImageDto = {
    name: 'test-image.jpg',
    description: 'Test image description',
    path: '/path/to/test-image.jpg',
    origin: 1,
    uuid: '123e4567-e89b-12d3-a456-426614174000',
    type: 1
  };

  const mockImage: Image = {
    id: 1,
    name: 'test-image.jpg',
    description: 'Test image description',
    path: '/path/to/test-image.jpg',
    origin: '1',
    uuid: '123e4567-e89b-12d3-a456-426614174000',
    type: 1.
  };

  const mockImageAnnotation: ImageAnnotation = {
    id: 1,
    name: 'test-image.jpg',
    description: 'Test image description',
    path: '/path/to/test-image.jpg',
    origin: '1',
    uuid: '123e4567-e89b-12d3-a456-426614174000',
    type: 1,
    annotations: []
  };

  const mockAddAnnotationDto: AddImageAnnotationDto = {
    name: 'test-annotation',
    description: 'Test annotation description',
    path: '/path/to/annotation.json',
    image_id: 1,
    origin: 1,
    type :'tipo 1'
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
    // Create mock service
    mockManageService = {
      addImage: jest.fn(),
      addImages: jest.fn(),
      addAnnotation: jest.fn(),
      addAnnotations: jest.fn(),
      getImagesAll: jest.fn(),
      getAnnotationsAll: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ImageAnotationController],
      providers: [
        {
          provide: ForManage,
          useValue: mockManageService,
        },
      ],
    }).compile();

    controller = module.get<ImageAnotationController>(ImageAnotationController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('addImage', () => {
    it('should add an image successfully', async () => {
      // Arrange
      mockManageService.addImage.mockResolvedValue(mockImage);

      // Act
      const result = await controller.addImage(mockAddImageDto);

      // Assert
      expect(result).toEqual(mockImage);
      expect(mockManageService.addImage).toHaveBeenCalledWith(
        expect.objectContaining({
          name: mockAddImageDto.name,
          description: mockAddImageDto.description,
          path: mockAddImageDto.path,
          origin: mockAddImageDto.origin.toString(),
          uuid: mockAddImageDto.uuid,
          type: mockAddImageDto.type
        })
      );
    });

    it('should throw HttpException when service throws error', async () => {
      // Arrange
      const errorMessage = 'Image name is required';
      mockManageService.addImage.mockRejectedValue(new Error(errorMessage));

      // Act & Assert
      await expect(controller.addImage(mockAddImageDto)).rejects.toThrow(
        new HttpException(errorMessage, HttpStatus.BAD_REQUEST)
      );
    });

    it('should throw HttpException with default message when service throws error without message', async () => {
      // Arrange
      mockManageService.addImage.mockRejectedValue(new Error());

      // Act & Assert
      await expect(controller.addImage(mockAddImageDto)).rejects.toThrow(
        new HttpException('Failed to create image', HttpStatus.BAD_REQUEST)
      );
    });
  });

  describe('addImages', () => {
    it('should add multiple images successfully', async () => {
      // Arrange
      const imageDtos = [mockAddImageDto, { ...mockAddImageDto, name: 'image2.jpg' }];
      const expectedIds = [1, 2];
      mockManageService.addImages.mockResolvedValue(expectedIds);

      // Act
      const result = await controller.addImages(imageDtos);

      // Assert
      expect(result).toEqual(expectedIds);
      expect(mockManageService.addImages).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ name: 'test-image.jpg' }),
          expect.objectContaining({ name: 'image2.jpg' })
        ])
      );
    });

    it('should throw HttpException when service throws error', async () => {
      // Arrange
      const errorMessage = 'Cannot add empty images array';
      mockManageService.addImages.mockRejectedValue(new Error(errorMessage));

      // Act & Assert
      await expect(controller.addImages([mockAddImageDto])).rejects.toThrow(
        new HttpException(errorMessage, HttpStatus.BAD_REQUEST)
      );
    });
  });

  describe('getImagesAll', () => {
    it('should return all images', async () => {
      // Arrange
      const images = [mockImageAnnotation, { ...mockImageAnnotation, id: 2, name: 'image2.jpg' }];
      mockManageService.getImagesAll.mockResolvedValue(images);

      // Act
      const result = await controller.getImagesAll();

      // Assert
      expect(result).toEqual(images);
      expect(mockManageService.getImagesAll).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no images exist', async () => {
      // Arrange
      mockManageService.getImagesAll.mockResolvedValue([]);

      // Act
      const result = await controller.getImagesAll();

      // Assert
      expect(result).toEqual([]);
      expect(mockManageService.getImagesAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('addAnnotation', () => {
    it('should add an annotation successfully', async () => {
      // Arrange
      mockManageService.addAnnotation.mockResolvedValue(mockAnnotation);

      // Act
      const result = await controller.addAnnotation(mockAddAnnotationDto);

      // Assert
      expect(result).toEqual(mockAnnotation);
      expect(mockManageService.addAnnotation).toHaveBeenCalledWith(
        expect.objectContaining({
          name: mockAddAnnotationDto.name,
          description: mockAddAnnotationDto.description,
          path: mockAddAnnotationDto.path,
          image_id: mockAddAnnotationDto.image_id,
          origin: mockAddAnnotationDto.origin
        })
      );
    });

    it('should throw HttpException when service throws error', async () => {
      // Arrange
      const errorMessage = 'Annotation name is required';
      mockManageService.addAnnotation.mockRejectedValue(new Error(errorMessage));

      // Act & Assert
      await expect(controller.addAnnotation(mockAddAnnotationDto)).rejects.toThrow(
        new HttpException(errorMessage, HttpStatus.BAD_REQUEST)
      );
    });

    it('should throw HttpException with default message when service throws error without message', async () => {
      // Arrange
      mockManageService.addAnnotation.mockRejectedValue(new Error());

      // Act & Assert
      await expect(controller.addAnnotation(mockAddAnnotationDto)).rejects.toThrow(
        new HttpException('Failed to create annotation', HttpStatus.BAD_REQUEST)
      );
    });
  });

  describe('addAnnotations', () => {
    it('should add multiple annotations successfully', async () => {
      // Arrange
      const annotationDtos = [mockAddAnnotationDto, { ...mockAddAnnotationDto, name: 'annotation2' }];
      const expectedIds = [1, 2];
      mockManageService.addAnnotations.mockResolvedValue(expectedIds);

      // Act
      const result = await controller.addAnnotations(annotationDtos);

      // Assert
      expect(result).toEqual(expectedIds);
      expect(mockManageService.addAnnotations).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ name: 'test-annotation' }),
          expect.objectContaining({ name: 'annotation2' })
        ])
      );
    });

    it('should throw HttpException when service throws error', async () => {
      // Arrange
      const errorMessage = 'Cannot add empty annotations array';
      mockManageService.addAnnotations.mockRejectedValue(new Error(errorMessage));

      // Act & Assert
      await expect(controller.addAnnotations([mockAddAnnotationDto])).rejects.toThrow(
        new HttpException(errorMessage, HttpStatus.BAD_REQUEST)
      );
    });
  });

  describe('getAnnotationsAll', () => {
    it('should return all annotations', async () => {
      // Arrange
      const annotations = [mockAnnotation, { ...mockAnnotation, id: 2, name: 'annotation2' }];
      mockManageService.getAnnotationsAll.mockResolvedValue(annotations);

      // Act
      const result = await controller.getAnnotationsAll();

      // Assert
      expect(result).toEqual(annotations);
      expect(mockManageService.getAnnotationsAll).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no annotations exist', async () => {
      // Arrange
      mockManageService.getAnnotationsAll.mockResolvedValue([]);

      // Act
      const result = await controller.getAnnotationsAll();

      // Assert
      expect(result).toEqual([]);
      expect(mockManageService.getAnnotationsAll).toHaveBeenCalledTimes(1);
    });
  });
});
