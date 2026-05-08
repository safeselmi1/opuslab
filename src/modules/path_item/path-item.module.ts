import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { PathItemSchema } from "../../../database/mongo/models/path-item"
import { PathItemMapper } from "./config/path-item.mapper"
import { PathItemRepo } from "./config/path-item.repo"

const pathItemModel = MongooseModule.forFeature([
  { name: Models.pathItems, schema: PathItemSchema },
])

@Module({
  exports: [
    { provide: Repos.pathItem, useClass: PathItemRepo },
    { provide: Mappers.pathItem, useClass: PathItemMapper },
  ],
  imports: [pathItemModel],
  providers: [
    { provide: Mappers.pathItem, useClass: PathItemMapper },
    { provide: Repos.pathItem, useClass: PathItemRepo },
  ],
})
export class PathItemModule {}
