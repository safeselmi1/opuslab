import { Inject } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"

import { FollowUpSessionDocument } from "../../../../database/mongo/models/follow-up-session"
import { IMapper } from "../../../common/mapper"
import { Mappers, Models } from "../../../utils/constants"
import { formatPersistence } from "../../../utils/format-persistence"
import { FollowUpSession } from "./follow-up-session.domain"
import { FollowUpSessionDTO } from "./follow-up-session.dto"
import { IFollowUpSessionRepo } from "./i-follow-up-session.repo"

export class FollowUpSessionRepo implements IFollowUpSessionRepo {
  constructor(
    @InjectModel(Models.followUpSessions)
    private readonly followUpSessionModel: Model<FollowUpSessionDocument>,
    @Inject(Mappers.followUpSession)
    private readonly followUpSessionMapper: IMapper<
      FollowUpSession,
      FollowUpSessionDTO
    >,
  ) {}

  async getById(followUpSessionId: string): Promise<FollowUpSession | null> {
    const existingFollowUpSession = await this.followUpSessionModel.findOne({
      _id: new Types.ObjectId(followUpSessionId),
      deletedAt: { $exists: false },
    })

    return existingFollowUpSession
      ? this.followUpSessionMapper.toDomain(existingFollowUpSession)
      : null
  }

  async listByCohortId(cohortId: string): Promise<Array<FollowUpSession>> {
    const followUpSessions = await this.followUpSessionModel.find({
      cohort: new Types.ObjectId(cohortId),
      deletedAt: { $exists: false },
    })

    return followUpSessions.map((followUpSession) =>
      this.followUpSessionMapper.toDomain(followUpSession),
    )
  }

  async save(followUpSession: FollowUpSession): Promise<void> {
    await this.followUpSessionModel.findOneAndUpdate(
      { _id: new Types.ObjectId(followUpSession.followUpSessionId) },
      formatPersistence(
        this.followUpSessionMapper.toPersistence(followUpSession),
      ),
      { new: true, upsert: true },
    )
  }
}
