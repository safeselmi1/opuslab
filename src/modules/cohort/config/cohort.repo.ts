import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, PipelineStage, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { CohortDocument } from "../../../../database/mongo/models/cohort"
import { formatPersistence } from "../../../utils/format-persistence"
import { Cohort } from "./cohort.domain"
import { CohortDTO } from "./cohort.dto"
import { ICohortRepo, ListCohortArgs } from "./i-cohort.repo"

@Injectable()
export class CohortRepo implements ICohortRepo {
  constructor(
    @InjectModel(Models.cohorts)
    private readonly cohortModel: Model<CohortDocument>,
    @Inject(Mappers.cohort)
    private readonly cohortMapper: IMapper<Cohort, CohortDTO>,
  ) {}

  async getById(cohortId: string): Promise<Cohort | null> {
    const [existingCohort] = await this.aggregate({ cohortId })
    return existingCohort ? this.cohortMapper.toDomain(existingCohort) : null
  }

  async list(args?: ListCohortArgs): Promise<Array<Cohort>> {
    const cohorts = await this.aggregate({
      endDate: args?.endDate,
      instructorId: args?.instructorId,
      pathId: args?.pathId,
      query: args?.query,
      startDate: args?.startDate,
      status: args?.status,
      studentId: args?.studentId,
    })

    return cohorts.map(this.cohortMapper.toDomain)
  }

  async save(args: Cohort): Promise<void> {
    await this.cohortModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.cohortId) },
      formatPersistence(this.cohortMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }

  private aggregate(args: BuildFilterAggregatorArgs) {
    const pipeline: Array<PipelineStage> = []
    pipeline.push({ $match: { deletedAt: { $exists: false } } })

    if (args.cohortId)
      pipeline.push({
        $match: {
          _id: new Types.ObjectId(args.cohortId),
        },
      })

    if (args.query)
      pipeline.push({
        $match: {
          name: {
            $options: "i",
            $regex: args.query,
          },
        },
      })

    if (args?.status) pipeline.push({ $match: { status: args.status } })

    if (args?.pathId) {
      const pathId = new Types.ObjectId(args.pathId)
      pipeline.push({ $match: { path: pathId } })
    }

    if (args?.startDate)
      pipeline.push({ $match: { startDate: { $gte: args.startDate } } })

    if (args?.endDate)
      pipeline.push({ $match: { endDate: { $lte: args.endDate } } })

    if (args?.studentId) {
      pipeline.push({
        $lookup: {
          as: "members",
          foreignField: "cohort",
          from: Models.cohortMembers,
          localField: "_id",
        },
      })

      const studentId = new Types.ObjectId(args.studentId)
      pipeline.push({ $match: { "members.student": studentId } })
      pipeline.push({ $project: { members: 0 } })
    }

    if (args?.instructorId) {
      pipeline.push({
        $lookup: {
          as: "instructors",
          foreignField: "cohort",
          from: Models.cohortInstructors,
          localField: "_id",
        },
      })

      const instructorId = new Types.ObjectId(args.instructorId)
      pipeline.push({ $match: { "instructors.instructor": instructorId } })
      pipeline.push({ $project: { members: 0 } })
    }

    return this.cohortModel.aggregate(pipeline)
  }
}

type BuildFilterAggregatorArgs = {
  cohortId?: string
  endDate?: Date
  instructorId?: string
  pathId?: string
  query?: string
  startDate?: Date
  status?: string
  studentId?: string
}
