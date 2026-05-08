import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { EdgeDocument } from "../../../../database/mongo/models/edge"
import { formatPersistence } from "../../../utils/format-persistence"
import { Edge } from "./edge.domain"
import { EdgeDTO } from "./edge.dto"
import { DeleteEdgeArgs, GetEdgeArgs, IEdgeRepo } from "./i-edge.repo"

@Injectable()
export class EdgeRepo implements IEdgeRepo {
  constructor(
    @InjectModel(Models.edges) private readonly edgeModel: Model<EdgeDocument>,
    @Inject(Mappers.edge) private readonly edgeMapper: IMapper<Edge, EdgeDTO>,
  ) {}

  async delete(args: DeleteEdgeArgs): Promise<void> {
    await this.edgeModel.findOneAndDelete({
      source: new Types.ObjectId(args.source),
      target: new Types.ObjectId(args.target),
    })
  }

  async get(args: GetEdgeArgs): Promise<Edge | null> {
    const existingEdge = await this.edgeModel.findOne({
      source: new Types.ObjectId(args.source),
      target: new Types.ObjectId(args.target),
    })

    return existingEdge ? this.edgeMapper.toDomain(existingEdge) : null
  }

  async list(): Promise<Array<Edge>> {
    const edges = await this.edgeModel.find()
    return edges.map(this.edgeMapper.toDomain)
  }

  async save(args: Edge): Promise<void> {
    await this.edgeModel.findOneAndUpdate(
      {
        source: new Types.ObjectId(args.source),
        target: new Types.ObjectId(args.target),
      },
      formatPersistence(this.edgeMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }
}
