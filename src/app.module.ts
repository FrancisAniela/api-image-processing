import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ImageAnnotationModule } from './image-annotation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
    }),
    ImageAnnotationModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }

