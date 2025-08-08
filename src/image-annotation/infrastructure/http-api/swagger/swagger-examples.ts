export const SwaggerExamples = {
  addImages: {
    example1: {
      summary: 'Example with two images',
      value: [
        {
          name: 'image1.jpg',
          description: 'First test image',
          path: '/path/to/image1.jpg',
          origin: 1,
          uuid: '123e4567-e89b-12d3-a456-426614174000',
          type: 1
        },
        {
          name: 'image2.jpg',
          description: 'Second test image',
          path: '/path/to/image2.jpg',
          origin: 2,
          uuid: '123e4567-e89b-12d3-a456-426614174001',
          type: 2
        }
      ]
    }
  },

  addAnnotations: {
    example1: {
      summary: 'Example with two annotations',
      value: [
        {
          name: 'annotation1',
          description: 'First test annotation',
          path: '/path/to/annotation1.json',
          image_id: 1,
          origin: 1
        },
        {
          name: 'annotation2',
          description: 'Second test annotation',
          path: '/path/to/annotation2.json',
          image_id: 2,
          origin: 2
        }
      ]
    }
  }
};
