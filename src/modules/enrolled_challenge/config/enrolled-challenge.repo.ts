import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { EnrolledChallengeDocument } from "../../../../database/mongo/models/enrolled-challenge"
import { formatPersistence } from "../../../utils/format-persistence"
import { EnrolledChallenge } from "./enrolled-challenge.domain"
import { EnrolledChallengeDTO } from "./enrolled-challenge.dto"
import {
  GetEnrolledChallengeArgs,
  IEnrolledChallengeRepo,
} from "./i-enrolled-challenge.repo"

@Injectable()
export class EnrolledChallengeRepo implements IEnrolledChallengeRepo {
  constructor(
    @InjectModel(Models.enrolledChallenges)
    private enrolledChallengeModel: Model<EnrolledChallengeDocument>,
    @Inject(Mappers.enrolledChallenge)
    private enrolledChallengeMapper: IMapper<
      EnrolledChallenge,
      EnrolledChallengeDTO
    >,
  ) {}

  async get(args: GetEnrolledChallengeArgs): Promise<EnrolledChallenge | null> {
    const enrolledChallenge = await this.enrolledChallengeModel.findOne({
      challenge: new Types.ObjectId(args.challengeId),
      student: new Types.ObjectId(args.studentId),
    })

    return enrolledChallenge
      ? this.enrolledChallengeMapper.toDomain(enrolledChallenge)
      : null
  }

  async listByChallengeId(
    challengeId: string,
  ): Promise<Array<EnrolledChallenge>> {
    const enrolledChallenges = await this.enrolledChallengeModel.find({
      challenge: new Types.ObjectId(challengeId),
    })

    return enrolledChallenges.map(this.enrolledChallengeMapper.toDomain)
  }

  async listByStudentId(studentId: string): Promise<Array<EnrolledChallenge>> {
    const enrolledChallenges = await this.enrolledChallengeModel.find({
      student: new Types.ObjectId(studentId),
    })

    return enrolledChallenges.map(this.enrolledChallengeMapper.toDomain)
  }

  async save(args: EnrolledChallenge): Promise<void> {
    await this.enrolledChallengeModel.findOneAndUpdate(
      {
        challenge: new Types.ObjectId(args.challenge),
        student: new Types.ObjectId(args.student),
      },
      formatPersistence(this.enrolledChallengeMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }
}
