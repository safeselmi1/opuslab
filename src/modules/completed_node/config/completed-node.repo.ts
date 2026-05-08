import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { CompletedNodeDocument } from "../../../../database/mongo/models/completed-node"
import { formatPersistence } from "../../../utils/format-persistence"
import { CompletedNode } from "./completed-node.domain"
import { CompletedNodeDTO } from "./completed-node.dto"
import {
  GetCompletedNodeArgs,
  ICompletedNodeRepo,
  ListCompletedNodesArgs,
} from "./i-completed-node.repo"

@Injectable()
export class CompletedNodeRepo implements ICompletedNodeRepo {
  constructor(
    @InjectModel(Models.completedNodes)
    private readonly completedNodeModel: Model<CompletedNodeDocument>,
    @Inject(Mappers.completedNode)
    private readonly completedNodeMapper: IMapper<
      CompletedNode,
      CompletedNodeDTO
    >,
  ) {}

  async get(args: GetCompletedNodeArgs): Promise<CompletedNode | null> {
    const existingEnrolledNode = await this.completedNodeModel.findOne({
      entity: new Types.ObjectId(args.entityId),
      path: new Types.ObjectId(args.pathId),
      student: new Types.ObjectId(args.studentId),
    })

    return existingEnrolledNode
      ? this.completedNodeMapper.toDomain(existingEnrolledNode)
      : null
  }

  async list(args: ListCompletedNodesArgs): Promise<Array<CompletedNode>> {
    const completedNodes = await this.completedNodeModel.find({
      path: new Types.ObjectId(args.pathId),
      student: new Types.ObjectId(args.studentId),
    })

    return completedNodes.map(this.completedNodeMapper.toDomain)
  }

  async save(args: CompletedNode): Promise<void> {
    await this.completedNodeModel.findOneAndUpdate(
      {
        entity: new Types.ObjectId(args.entity),
        path: new Types.ObjectId(args.path),
        student: new Types.ObjectId(args.student),
      },
      formatPersistence(this.completedNodeMapper.toPersistence(args)),
      {
        new: true,
        upsert: true,
      },
    )
  }
}
