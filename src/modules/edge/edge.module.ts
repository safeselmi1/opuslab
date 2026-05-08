import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { EdgeSchema } from "../../../database/mongo/models/edge"
import { EdgeMapper } from "./config/edge.mapper"
import { EdgeRepo } from "./config/edge.repo"

const edgeModel = MongooseModule.forFeature([
  { name: Models.edges, schema: EdgeSchema },
])

@Module({
  exports: [
    { provide: Repos.edge, useClass: EdgeRepo },
    { provide: Mappers.edge, useClass: EdgeMapper },
  ],
  imports: [edgeModel],
  providers: [
    { provide: Mappers.edge, useClass: EdgeMapper },
    { provide: Repos.edge, useClass: EdgeRepo },
  ],
})
export class EdgeModule {}
