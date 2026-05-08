import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { GraphItemSchema } from "../../../database/mongo/models/graph-item"
import { GraphMapper } from "./config/graph.mapper"
import { GraphRepo } from "./config/graph.repo"

const graphItemModel = MongooseModule.forFeature([
  { name: Models.graphItems, schema: GraphItemSchema },
])

@Module({
  exports: [
    { provide: Repos.graph, useClass: GraphRepo },
    { provide: Mappers.graph, useClass: GraphMapper },
  ],
  imports: [graphItemModel],
  providers: [
    { provide: Mappers.graph, useClass: GraphMapper },
    { provide: Repos.graph, useClass: GraphRepo },
  ],
})
export class GraphModule {}
