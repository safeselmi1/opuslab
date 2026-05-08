import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { CompletedChoiceQuestionDocument } from "../../../../database/mongo/models/completed-choice-question"
import { formatPersistence } from "../../../utils/format-persistence"
import { CompletedChoiceQuestion } from "./completed-choice-question.domain"
import { CompletedChoiceQuestionDTO } from "./completed-choice-question.dto"
import {
  GetCompletedChoiceQuestionArgs,
  ICompletedChoiceQuestionRepo,
} from "./i-completed-choice-question.repo"

@Injectable()
export class CompletedChoiceQuestionRepo
  implements ICompletedChoiceQuestionRepo
{
  constructor(
    @InjectModel(Models.completedChoiceQuestions)
    private readonly completedChoiceQuestionModel: Model<CompletedChoiceQuestionDocument>,
    @Inject(Mappers.completedChoiceQuestion)
    private readonly completedChoiceQuestionMapper: IMapper<
      CompletedChoiceQuestion,
      CompletedChoiceQuestionDTO
    >,
  ) {}

  async get(
    args: GetCompletedChoiceQuestionArgs,
  ): Promise<CompletedChoiceQuestion | null> {
    const completedChoiceQuestion =
      await this.completedChoiceQuestionModel.findOne({
        choiceQuestion: new Types.ObjectId(args.questionId),
        path: new Types.ObjectId(args.pathId),
        quiz: new Types.ObjectId(args.quizId),
        student: new Types.ObjectId(args.studentId),
      })

    return completedChoiceQuestion
      ? this.completedChoiceQuestionMapper.toDomain(completedChoiceQuestion)
      : null
  }

  async save(args: CompletedChoiceQuestion): Promise<void> {
    await this.completedChoiceQuestionModel.findOneAndUpdate(
      {
        choiceQuestion: new Types.ObjectId(args.choiceQuestion),
        path: new Types.ObjectId(args.path),
        quiz: new Types.ObjectId(args.quiz),
        student: new Types.ObjectId(args.student),
      },
      formatPersistence(this.completedChoiceQuestionMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }
}
