import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"

import { CohortInstructorDocument } from "../../../../database/mongo/models/cohort-instructor"
import { IMapper } from "../../../common/mapper"
import { Mappers, Models } from "../../../utils/constants"
import { formatPersistence } from "../../../utils/format-persistence"
import { CohortInstructor } from "./cohort-instructor.domain"
import { CohortInstructorDTO } from "./cohort-instructor.dto"
import {
  GetCohortInstructorArgs,
  ICohortInstructorRepo,
} from "./i-cohort-instructor.repo"

@Injectable()
export class CohortInstructorRepo implements ICohortInstructorRepo {
  constructor(
    @InjectModel(Models.cohortInstructors)
    private readonly cohortInstructorModel: Model<CohortInstructorDocument>,
    @Inject(Mappers.cohortInstructor)
    private readonly cohortInstructorMapper: IMapper<
      CohortInstructor,
      CohortInstructorDTO
    >,
  ) {}

  async get(args: GetCohortInstructorArgs): Promise<CohortInstructor | null> {
    const existingCohort = await this.cohortInstructorModel.findOne({
      cohort: new Types.ObjectId(args.cohortId),
      expelledAt: { $exists: false },
      instructor: new Types.ObjectId(args.instructorId),
    })
    return existingCohort
      ? this.cohortInstructorMapper.toDomain(existingCohort)
      : null
  }

  async listByCohortId(cohortId: string): Promise<Array<CohortInstructor>> {
    const cohortInstructor = await this.cohortInstructorModel.find({
      cohort: new Types.ObjectId(cohortId),
      expelledAt: { $exists: false },
    })

    return cohortInstructor.map((doc) =>
      this.cohortInstructorMapper.toDomain(doc),
    )
  }

  async listByInstructorId(
    instructorId: string,
  ): Promise<Array<CohortInstructor>> {
    const cohortInstructors = await this.cohortInstructorModel.find({
      expelledAt: { $exists: false },
      instructor: new Types.ObjectId(instructorId),
    })

    return cohortInstructors.map((doc) =>
      this.cohortInstructorMapper.toDomain(doc),
    )
  }

  async save(args: CohortInstructor): Promise<void> {
    await this.cohortInstructorModel.findOneAndUpdate(
      {
        cohort: new Types.ObjectId(args.cohort),
        instructor: new Types.ObjectId(args.instructor),
      },
      formatPersistence(this.cohortInstructorMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }
}
