import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { CompletedNodeSchema } from "../../../database/mongo/models/completed-node"
import { CompletedNodeMapper } from "./config/completed-node.mapper"
import { CompletedNodeRepo } from "./config/completed-node.repo"

const completedNodeModel = MongooseModule.forFeature([
  { name: Models.completedNodes, schema: CompletedNodeSchema },
])

@Module({
  exports: [
    { provide: Mappers.completedNode, useClass: CompletedNodeMapper },
    { provide: Repos.completedNode, useClass: CompletedNodeRepo },
  ],
  imports: [completedNodeModel],
  providers: [
    { provide: Mappers.completedNode, useClass: CompletedNodeMapper },
    { provide: Repos.completedNode, useClass: CompletedNodeRepo },
  ],
})
export class CompletedNodeModule {}
