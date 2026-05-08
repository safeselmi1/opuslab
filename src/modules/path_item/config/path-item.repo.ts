import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, PipelineStage, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { PathItemDocument } from "../../../../database/mongo/models/path-item"
import { formatPersistence } from "../../../utils/format-persistence"
import {
  GetPathItemArgs,
  IPathItemRepo,
  ListPathItemsArgs,
} from "./i-path-item.repo"
import { PathItem } from "./path-item.domain"
import { PathItemDTO } from "./path-item.dto"

@Injectable()
export class PathItemRepo implements IPathItemRepo {
  constructor(
    @Inject(Mappers.pathItem)
    private readonly pathItemMapper: IMapper<PathItem, PathItemDTO>,
    @InjectModel(Models.pathItems)
    private readonly pathItemModel: Model<PathItemDocument>,
  ) {}

  async get(args: GetPathItemArgs): Promise<null | PathItem> {
    const existingPathItem = await this.pathItemModel.findOne({
      deletedAt: { $exists: false },
      entity: new Types.ObjectId(args.entityId),
      path: new Types.ObjectId(args.pathId),
    })

    return existingPathItem
      ? this.pathItemMapper.toDomain(existingPathItem)
      : null
  }

  async getById(pathItemId: string): Promise<null | PathItem> {
    const existingPathItem = await this.pathItemModel.findOne({
      _id: new Types.ObjectId(pathItemId),
      deletedAt: { $exists: false },
    })

    return existingPathItem
      ? this.pathItemMapper.toDomain(existingPathItem)
      : null
  }

  async list(args: ListPathItemsArgs): Promise<Array<PathItem>> {
    const pipeline: Array<PipelineStage> = [
      { $match: { path: new Types.ObjectId(args.pathId) } },
      { $addFields: { isStart: { $not: "$prevItem" } } },
      { $match: { isStart: true } },
      {
        $graphLookup: {
          as: "sortedPathItems",
          connectFromField: "nextItem",
          connectToField: "_id",
          depthField: "order",
          from: Models.pathItems,
          startWith: "$_id",
        },
      },
      { $unwind: "$sortedPathItems" },
      {
        $replaceRoot: { newRoot: "$sortedPathItems" },
      },
      { $sort: { order: 1 } },
      { $project: { order: 0 } },
      {
        $match: { deletedAt: { $exists: false } },
      },
    ]

    if (args.entityType)
      pipeline.push({ $match: { entityType: args.entityType } })

    const pathItems = await this.pathItemModel.aggregate(pipeline)
    return pathItems.map(this.pathItemMapper.toDomain)
  }

  async save(args: PathItem): Promise<void> {
    await this.pathItemModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.pathItemId) },
      formatPersistence(this.pathItemMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }
}
