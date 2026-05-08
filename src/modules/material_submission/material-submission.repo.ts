import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { MaterialSubmissionDocument } from "database/mongo/models/material-submission"
import { Model, PipelineStage, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { formatPersistence } from "../../utils/format-persistence"
import {
  GetMaterialSubmissionArgs,
  IMaterialSubmissionRepo,
  ListMaterialSubmissionArgs,
} from "./i-material-submission.repo"
import { MaterialSubmission } from "./material-submission.domain"
import { MaterialSubmissionDTO } from "./material-submission.dto"

type BuildSubmissionAggregatorArgs = {
  cohortId?: string
  materialId?: string
  status?: "pending" | "submitted"
  studentId?: string
}

@Injectable()
export class MaterialSubmissionRepo implements IMaterialSubmissionRepo {
  constructor(
    @InjectModel(Models.materialSubmissions)
    private readonly materialSubmissionModel: Model<MaterialSubmissionDocument>,
    @Inject(Mappers.materialSubmission)
    private readonly submissionMapper: IMapper<
      MaterialSubmission,
      MaterialSubmissionDTO
    >,
  ) {}

  async get(
    args: GetMaterialSubmissionArgs,
  ): Promise<MaterialSubmission | null> {
    const existingMaterialSubmission =
      await this.materialSubmissionModel.findOne({
        cohort: new Types.ObjectId(args.cohortId),
        material: new Types.ObjectId(args.materialId),
        student: new Types.ObjectId(args.studentId),
      })

    return existingMaterialSubmission
      ? this.submissionMapper.toDomain(existingMaterialSubmission)
      : null
  }

  async list(
    args?: ListMaterialSubmissionArgs,
  ): Promise<Array<MaterialSubmission>> {
    const submissions = await this.aggregate({
      cohortId: args?.cohortId,
      materialId: args?.materialId,
      status: args?.status,
      studentId: args?.studentId,
    })

    return submissions.map(this.submissionMapper.toDomain)
  }

  async save(args: MaterialSubmission): Promise<void> {
    await this.materialSubmissionModel.findOneAndUpdate(
      {
        cohort: new Types.ObjectId(args.cohort),
        material: new Types.ObjectId(args.material),
        student: new Types.ObjectId(args.student),
      },
      formatPersistence(this.submissionMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }

  private aggregate(args: BuildSubmissionAggregatorArgs) {
    const pipeline: Array<PipelineStage> = []

    if (args.materialId)
      pipeline.push({
        $match: {
          material: new Types.ObjectId(args.materialId),
        },
      })

    if (args.cohortId)
      pipeline.push({
        $match: {
          cohort: new Types.ObjectId(args.cohortId),
        },
      })

    if (args.studentId)
      pipeline.push({
        $match: {
          student: new Types.ObjectId(args.studentId),
        },
      })

    if (args.status)
      pipeline.push({
        $match: { status: args.status },
      })

    return this.materialSubmissionModel.aggregate(pipeline)
  }
}
