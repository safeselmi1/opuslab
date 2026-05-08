import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"
import { JwtMiddleware } from "src/common/jwt.middleware"
import { LoggedMiddleware } from "src/common/logged.middleware"
import { UseCases } from "src/utils/constants"

import { AccessModule } from "../access/access.module"
import { UserModule } from "../user/user.module"
import { FileController } from "./file.controller"
import { FileBlobAzure } from "./file-blob-azure.services"

@Module({
  controllers: [FileController],
  imports: [AccessModule, UserModule],
  providers: [{ provide: UseCases.fileBlobAzure, useClass: FileBlobAzure }],
})
export class FileModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(JwtMiddleware, LoggedMiddleware).forRoutes(FileController)
  }
}
