import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AddImageDto, AddImageAnnotationDto } from '../../dtos/image-annotation.dto';
import { SwaggerExamples } from './swagger-examples';

export const ApiAddImage = () => applyDecorators(
  ApiOperation({ summary: 'Add an image' }),
  ApiResponse({ status: 201, description: 'Image created successfully' }),
  ApiResponse({ status: 400, description: 'Invalid image data' })
);

export const ApiAddImages = () => applyDecorators(
  ApiOperation({ summary: 'Add multiple images' }),
  ApiBody({ 
    description: 'Array of images to create',
    type: [AddImageDto],
    examples: SwaggerExamples.addImages
  }),
  ApiResponse({ status: 201, description: 'Images created successfully', type: [Number] }),
  ApiResponse({ status: 400, description: 'Invalid images data' })
);

export const ApiGetImages = () => applyDecorators(
  ApiOperation({ summary: 'Get all images' }),
  ApiResponse({ status: 200, description: 'List of all images' })
);

export const ApiAddAnnotation = () => applyDecorators(
  ApiOperation({ summary: 'Add an annotation' }),
  ApiResponse({ status: 201, description: 'Annotation created successfully' }),
  ApiResponse({ status: 400, description: 'Invalid annotation data' })
);

export const ApiAddAnnotations = () => applyDecorators(
  ApiOperation({ summary: 'Add multiple annotations' }),
  ApiBody({ 
    description: 'Array of annotations to create',
    type: [AddImageAnnotationDto],
    examples: SwaggerExamples.addAnnotations
  }),
  ApiResponse({ status: 201, description: 'Annotations created successfully', type: [Number] }),
  ApiResponse({ status: 400, description: 'Invalid annotations data' })
);

export const ApiGetAnnotations = () => applyDecorators(
  ApiOperation({ summary: 'Get all annotations' }),
  ApiResponse({ status: 200, description: 'List of all annotations' })
);
