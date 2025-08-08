import { PrismaModule } from "src/prisma-config";
import { Module } from "@nestjs/common";
import { AnnotationRepository, ImageRepository } from "./infrastructure";
import { ForAnnotationQuery, ForImageQuery } from "./domain";
import { ManageUseCaseService } from "./app";
import { ForManage } from "./domain";
import { ImageAnotationController } from "./infrastructure";
@Module({
    imports: [
        PrismaModule, 
    ],
    controllers: [ImageAnotationController],
    providers: [
        AnnotationRepository,{
            provide: ForAnnotationQuery,
            useClass: AnnotationRepository
        },
        ImageRepository,{
            provide: ForImageQuery,
            useClass: ImageRepository
        },
        ManageUseCaseService,{
            provide: ForManage,
            useClass: ManageUseCaseService
        }
    ]
})

export class ImageAnnotationModule { }