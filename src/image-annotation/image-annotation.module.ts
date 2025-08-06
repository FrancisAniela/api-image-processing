import { PrismaModule } from "src/prisma-config";
import { Module } from "@nestjs/common";

@Module({
    imports: [
        PrismaModule, 
    ],
    controllers: [],
    providers: [
 
    ]
})

export class ImageAnnotationModule { }