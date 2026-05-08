import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { PathSchema } from "../../../database/mongo/models/path"
import { PathMapper } from "./config/path.mapper"
import { PathRepo } from "./config/path.repo"

const pathModel = MongooseModule.forFeature([
  { name: Models.paths, schema: PathSchema },
])

@Module({
  exports: [
    { provide: Repos.path, useClass: PathRepo },
    { provide: Mappers.path, useClass: PathMapper },
  ],
  imports: [pathModel],
  providers: [
    { provide: Mappers.path, useClass: PathMapper },
    { provide: Repos.path, useClass: PathRepo },
  ],
})
export class PathModule {}
