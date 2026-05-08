import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Promise, Types } from "mongoose"

import { CompletedCheckpointFeedbackDocument } from "../../../../database/mongo/models/completed-checkpoint-feedback"
import { IMapper } from "../../../common/mapper"
import { Mappers, Models } from "../../../utils/constants"
import { formatPersistence } from "../../../utils/format-persistence"
import { CompletedCheckpointFeedback } from "./completed-checkpoint-feedback.domain"
import { CompletedCheckpointFeedbackDTO } from "./completed-checkpoint-feedback.dto"
import {
  GetCompletedCheckpointFeedbackArgs,
  ICompletedCheckpointFeedbackRepo,
} from "./i-completed-checkpoint-feedback.repo"

@Injectable()
export class CompletedCheckpointFeedbackRepo
  implements ICompletedCheckpointFeedbackRepo
{
  constructor(
    @InjectModel(Models.completedCheckpointsFeedback)
    private readonly completedCheckpointsFeedbackModel: Model<CompletedCheckpointFeedbackDocument>,
    @Inject(Mappers.completedCheckpointFeedback)
    private readonly completedCheckpointFeedbackMapper: IMapper<
      CompletedCheckpointFeedback,
      CompletedCheckpointFeedbackDTO
    >,
  ) {}

  async get(
    args: GetCompletedCheckpointFeedbackArgs,
  ): Promise<CompletedCheckpointFeedback | null> {
    const existingCompletedCheckpointFeedback =
      await this.completedCheckpointsFeedbackModel.findOne({
        checkpoint: new Types.ObjectId(args.checkpointId),
        path: new Types.ObjectId(args.pathId),
        student: new Types.ObjectId(args.studentId),
      })

    return existingCompletedCheckpointFeedback
      ? this.completedCheckpointFeedbackMapper.toDomain(
          existingCompletedCheckpointFeedback,
        )
      : null
  }

  async save(args: CompletedCheckpointFeedback): Promise<void> {
    await this.completedCheckpointsFeedbackModel.findOneAndUpdate(
      {
        checkpoint: new Types.ObjectId(args.checkpoint),
        path: new Types.ObjectId(args.path),
        student: new Types.ObjectId(args.student),
      },
      formatPersistence(
        this.completedCheckpointFeedbackMapper.toPersistence(args),
      ),
      { new: true, upsert: true },
    )
  }
}
