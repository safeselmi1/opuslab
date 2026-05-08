import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { MaterialSubmissionFeedbackDocument } from "../../../database/mongo/models/material-submission-feedback"
import { formatPersistence } from "../../utils/format-persistence"
import { GetMaterialSubmissionArgs } from "../material_submission/i-material-submission.repo"
import { IMaterialSubmissionFeedbackRepo } from "./i-material-submission-feedback.repo"
import { MaterialSubmissionFeedback } from "./material-submission-feedback.domain"
import { MaterialSubmissionFeedbackDTO } from "./material-submission-feedback.dto"

@Injectable()
export class MaterialSubmissionFeedbackRepo
  implements IMaterialSubmissionFeedbackRepo
{
  constructor(
    @InjectModel(Models.materialSubmissionsFeedback)
    private readonly feedbackModel: Model<MaterialSubmissionFeedbackDocument>,
    @Inject(Mappers.materialSubmissionFeedback)
    private readonly materialSubmissionFeedbackMapper: IMapper<
      MaterialSubmissionFeedback,
      MaterialSubmissionFeedbackDTO
    >,
  ) {}

  async get(
    args: GetMaterialSubmissionArgs,
  ): Promise<MaterialSubmissionFeedback | null> {
    const materialSubmissionFeedback = await this.feedbackModel.findOne({
      cohort: new Types.ObjectId(args.cohortId),
      material: new Types.ObjectId(args.materialId),
      student: new Types.ObjectId(args.studentId),
    })

    return materialSubmissionFeedback
      ? this.materialSubmissionFeedbackMapper.toDomain(
          materialSubmissionFeedback,
        )
      : null
  }

  async save(
    materialSubmissionFeedback: MaterialSubmissionFeedback,
  ): Promise<void> {
    await this.feedbackModel.findOneAndUpdate(
      {
        cohort: new Types.ObjectId(materialSubmissionFeedback.cohort),
        material: new Types.ObjectId(materialSubmissionFeedback.material),
        student: new Types.ObjectId(materialSubmissionFeedback.student),
      },
      formatPersistence(
        this.materialSubmissionFeedbackMapper.toPersistence(
          materialSubmissionFeedback,
        ),
      ),
      { new: true, upsert: true },
    )
  }
}
