import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"

import { CohortMemberDocument } from "../../../../database/mongo/models/cohort-member"
import { IMapper } from "../../../common/mapper"
import { Mappers, Models } from "../../../utils/constants"
import { formatPersistence } from "../../../utils/format-persistence"
import { CohortMember } from "./cohort-member.domain"
import { CohortMemberDTO } from "./cohort-member.dto"
import { GetCohortMembersArgs, ICohortMemberRepo } from "./i-cohort-member.repo"

@Injectable()
export class CohortMemberRepo implements ICohortMemberRepo {
  constructor(
    @InjectModel(Models.cohortMembers)
    private readonly cohortMemberModel: Model<CohortMemberDocument>,
    @Inject(Mappers.cohortMember)
    private readonly cohortMemberMapper: IMapper<CohortMember, CohortMemberDTO>,
  ) {}

  async get(args: GetCohortMembersArgs): Promise<CohortMember | null> {
    const existingCohort = await this.cohortMemberModel.findOne({
      cohort: new Types.ObjectId(args.cohortId),
      expelledAt: { $exists: false },
      student: new Types.ObjectId(args.studentId),
    })
    return existingCohort
      ? this.cohortMemberMapper.toDomain(existingCohort)
      : null
  }

  async listByCohortId(cohortId: string): Promise<Array<CohortMember>> {
    const cohortMember = await this.cohortMemberModel.find({
      cohort: new Types.ObjectId(cohortId),
      expelledAt: { $exists: false },
    })

    return cohortMember.map((doc) => this.cohortMemberMapper.toDomain(doc))
  }

  async save(cohortMember: CohortMember): Promise<void> {
    await this.cohortMemberModel.findOneAndUpdate(
      {
        cohort: new Types.ObjectId(cohortMember.cohort),
        student: new Types.ObjectId(cohortMember.student),
      },
      formatPersistence(this.cohortMemberMapper.toPersistence(cohortMember)),
      { new: true, upsert: true },
    )
  }
}
