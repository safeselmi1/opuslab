import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { GraphItemDocument } from "../../../../database/mongo/models/graph-item"
import { formatPersistence } from "../../../utils/format-persistence"
import { Graph } from "./graph.domain"
import { GraphDTO } from "./graph.dto"
import { IGraphRepo, ListGraphItemsArgs } from "./i-graph.repo"

@Injectable()
export class GraphRepo implements IGraphRepo {
  constructor(
    @InjectModel(Models.graphItems)
    private graphItemModel: Model<GraphItemDocument>,
    @Inject(Mappers.graph)
    private readonly graphMapper: IMapper<Graph, GraphDTO>,
  ) {}

  async getByEntity(entity: string): Promise<Graph | null> {
    const existingGraph = await this.graphItemModel.findOne({
      deletedAt: { $exists: false },
      entity: new Types.ObjectId(entity),
    })

    return existingGraph ? this.graphMapper.toDomain(existingGraph) : null
  }

  async getById(graphId: string): Promise<Graph | null> {
    const existingGraph = await this.graphItemModel.findOne({
      _id: new Types.ObjectId(graphId),
      deletedAt: { $exists: false },
    })

    return existingGraph ? this.graphMapper.toDomain(existingGraph) : null
  }

  async list(args?: ListGraphItemsArgs): Promise<Array<Graph>> {
    if (!args?.neighborsOf) {
      const graphItems = await this.graphItemModel.find({
        deletedAt: { $exists: false },
        ...(args?.entityType ? { entityType: args.entityType } : {}),
      })

      return graphItems.map(this.graphMapper.toDomain)
    }

    const graphItemObjectId = new Types.ObjectId(args.neighborsOf)

    const neighbors = await this.graphItemModel.aggregate([
      { $match: { _id: graphItemObjectId } },
      {
        $lookup: {
          as: "neighborEdges",
          foreignField: "source",
          from: Models.edges,
          localField: "_id",
        },
      },
      {
        $unwind: "$neighborEdges",
      },
      {
        $lookup: {
          as: "neighbor",
          foreignField: "_id",
          from: Models.graphItems,
          localField: "neighborEdges.target",
        },
      },
      {
        $unwind: "$neighbor",
      },
      {
        $project: {
          neighbor: 1,
        },
      },
    ])

    return neighbors.map((neighbor) =>
      this.graphMapper.toDomain(neighbor.neighbor),
    )
  }

  async save(args: Graph): Promise<void> {
    await this.graphItemModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.graphId) },
      formatPersistence(this.graphMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }
}
