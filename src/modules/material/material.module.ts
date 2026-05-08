import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { MaterialSchema } from "../../../database/mongo/models/material"
import { Mappers, Models, Repos } from "../../utils/constants"
import { MaterialMapper } from "./config/material.mapper"
import { MaterialRepo } from "./config/material.repo"

const materialModel = MongooseModule.forFeature([
  { name: Models.materials, schema: MaterialSchema },
])

@Module({
  exports: [
    { provide: Repos.material, useClass: MaterialRepo },
    { provide: Mappers.material, useClass: MaterialMapper },
  ],
  imports: [materialModel],
  providers: [
    { provide: Repos.material, useClass: MaterialRepo },
    { provide: Mappers.material, useClass: MaterialMapper },
  ],
})
export class MaterialModule {}
