import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, PipelineStage, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { ChoiceQuestionDocument } from "../../../../database/mongo/models/choice-question"
import { formatPersistence } from "../../../utils/format-persistence"
import { ChoiceQuestion } from "./choice-question.domain"
import { ChoiceQuestionDTO } from "./choice-question.dto"
import {
  GetChoiceQuestionArgs,
  IChoiceQuestionRepo,
} from "./i-choice-question.repo"

type BuildFilterAggregatorArgs = {
  language?: string
  questionId?: string
}

@Injectable()
export class ChoiceQuestionRepo implements IChoiceQuestionRepo {
  constructor(
    @InjectModel(Models.choiceQuestions)
    private readonly choiceQuestionModel: Model<ChoiceQuestionDocument>,
    @Inject(Mappers.choiceQuestion)
    private readonly choiceQuestionMapper: IMapper<
      ChoiceQuestion,
      ChoiceQuestionDTO
    >,
  ) {}

  async get(args: GetChoiceQuestionArgs): Promise<ChoiceQuestion | null> {
    const [subQuiz] = await this.aggregate({
      language: args.language,
      questionId: args.questionId,
    })

    return subQuiz ? this.choiceQuestionMapper.toDomain(subQuiz) : null
  }

  async save(args: ChoiceQuestion): Promise<void> {
    await this.choiceQuestionModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.choiceQuestionId) },
      formatPersistence(this.choiceQuestionMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }

  private aggregate(args: BuildFilterAggregatorArgs) {
    const pipeline: Array<PipelineStage> = []

    if (args.questionId)
      pipeline.push({ $match: { _id: new Types.ObjectId(args.questionId) } })
    pipeline.push({ $match: { deletedAt: { $exists: false } } })

    if (!args.language)
      pipeline.push({
        $set: {
          correctAnswerFeedback: {
            $concatArrays: [
              {
                $filter: {
                  as: "feedback",
                  cond: { $eq: ["$$feedback.language", "$defaultLanguage"] },
                  input: "$correctAnswerFeedback",
                },
              },
              {
                $filter: {
                  as: "feedback",
                  cond: { $ne: ["$$feedback.language", "$defaultLanguage"] },
                  input: "$correctAnswerFeedback",
                },
              },
            ],
          },
          headline: {
            $concatArrays: [
              {
                $filter: {
                  as: "item",
                  cond: { $eq: ["$$item.language", "$defaultLanguage"] },
                  input: "$headline",
                },
              },
              {
                $filter: {
                  as: "item",
                  cond: { $ne: ["$$item.language", "$defaultLanguage"] },
                  input: "$headline",
                },
              },
            ],
          },
          hints: {
            $map: {
              as: "hint",
              in: {
                $mergeObjects: [
                  "$$hint",
                  {
                    details: {
                      $concatArrays: [
                        {
                          $filter: {
                            as: "detail",
                            cond: {
                              $eq: ["$$detail.language", "$defaultLanguage"],
                            },
                            input: "$$hint.details",
                          },
                        },
                        {
                          $filter: {
                            as: "detail",
                            cond: {
                              $ne: ["$$detail.language", "$defaultLanguage"],
                            },
                            input: "$$hint.details",
                          },
                        },
                      ],
                    },
                  },
                ],
              },
              input: "$hints",
            },
          },
          metaTags: {
            $map: {
              as: "metaTagArray",
              in: {
                $concatArrays: [
                  {
                    $filter: {
                      as: "metaTag",
                      cond: { $eq: ["$$metaTag.language", "$defaultLanguage"] },
                      input: "$$metaTagArray",
                    },
                  },
                  {
                    $filter: {
                      as: "metaTag",
                      cond: { $ne: ["$$metaTag.language", "$defaultLanguage"] },
                      input: "$$metaTagArray",
                    },
                  },
                ],
              },
              input: "$metaTags",
            },
          },
          options: {
            $map: {
              as: "optionArray",
              in: {
                $concatArrays: [
                  {
                    $filter: {
                      as: "option",
                      cond: { $eq: ["$$option.language", "$defaultLanguage"] },
                      input: "$$optionArray",
                    },
                  },
                  {
                    $filter: {
                      as: "option",
                      cond: { $ne: ["$$option.language", "$defaultLanguage"] },
                      input: "$$optionArray",
                    },
                  },
                ],
              },
              input: "$options",
            },
          },
          wrongAnswerFeedback: {
            $concatArrays: [
              {
                $filter: {
                  as: "feedback",
                  cond: { $eq: ["$$feedback.language", "$defaultLanguage"] },
                  input: "$wrongAnswerFeedback",
                },
              },
              {
                $filter: {
                  as: "feedback",
                  cond: { $ne: ["$$feedback.language", "$defaultLanguage"] },
                  input: "$wrongAnswerFeedback",
                },
              },
            ],
          },
        },
      })

    if (args.language)
      pipeline.push({
        $set: {
          correctAnswerFeedback: {
            $let: {
              in: {
                $cond: {
                  else: {
                    $filter: {
                      as: "item",
                      cond: { $eq: ["$$item.language", "$defaultLanguage"] },
                      input: "$correctAnswerFeedback",
                    },
                  },
                  if: { $gt: [{ $size: "$$languageMatch" }, 0] },
                  then: "$$languageMatch",
                },
              },
              vars: {
                languageMatch: {
                  $filter: {
                    as: "item",
                    cond: { $eq: ["$$item.language", args.language] },
                    input: "$correctAnswerFeedback",
                  },
                },
              },
            },
          },
          headline: {
            $let: {
              in: {
                $cond: {
                  else: {
                    $filter: {
                      as: "item",
                      cond: { $eq: ["$$item.language", "$defaultLanguage"] },
                      input: "$headline",
                    },
                  },
                  if: { $gt: [{ $size: "$$languageMatch" }, 0] },
                  then: "$$languageMatch",
                },
              },
              vars: {
                languageMatch: {
                  $filter: {
                    as: "item",
                    cond: { $eq: ["$$item.language", args.language] },
                    input: "$headline",
                  },
                },
              },
            },
          },
          hints: {
            $map: {
              as: "hint",
              in: {
                $mergeObjects: [
                  "$$hint",
                  {
                    details: {
                      $let: {
                        in: {
                          $cond: {
                            else: {
                              $filter: {
                                as: "detail",
                                cond: {
                                  $eq: [
                                    "$$detail.language",
                                    "$defaultLanguage",
                                  ],
                                },
                                input: "$$hint.details",
                              },
                            },
                            if: { $gt: [{ $size: "$$languageMatch" }, 0] },
                            then: "$$languageMatch",
                          },
                        },
                        vars: {
                          languageMatch: {
                            $filter: {
                              as: "detail",
                              cond: {
                                $eq: ["$$detail.language", args.language],
                              },
                              input: "$$hint.details",
                            },
                          },
                        },
                      },
                    },
                  },
                ],
              },
              input: "$hints",
            },
          },
          metaTags: {
            $map: {
              as: "metaTagArray",
              in: {
                $let: {
                  in: {
                    $cond: {
                      else: {
                        $filter: {
                          as: "metaTag",
                          cond: {
                            $eq: ["$$metaTag.language", "$defaultLanguage"],
                          },
                          input: "$$metaTagArray",
                        },
                      },
                      if: { $gt: [{ $size: "$$languageMatch" }, 0] },
                      then: "$$languageMatch",
                    },
                  },
                  vars: {
                    languageMatch: {
                      $filter: {
                        as: "metaTag",
                        cond: { $eq: ["$$metaTag.language", args.language] },
                        input: "$$metaTagArray",
                      },
                    },
                  },
                },
              },
              input: "$metaTags",
            },
          },
          options: {
            $map: {
              as: "optionsArray",
              in: {
                $let: {
                  in: {
                    $cond: {
                      else: {
                        $filter: {
                          as: "option",
                          cond: {
                            $eq: ["$$option.language", "$defaultLanguage"],
                          },
                          input: "$$optionsArray",
                        },
                      },
                      if: { $gt: [{ $size: "$$languageMatch" }, 0] },
                      then: "$$languageMatch",
                    },
                  },
                  vars: {
                    languageMatch: {
                      $filter: {
                        as: "option",
                        cond: { $eq: ["$$option.language", args.language] },
                        input: "$$optionsArray",
                      },
                    },
                  },
                },
              },
              input: "$options",
            },
          },
          wrongAnswerFeedback: {
            $let: {
              in: {
                $cond: {
                  else: {
                    $filter: {
                      as: "item",
                      cond: { $eq: ["$$item.language", "$defaultLanguage"] },
                      input: "$wrongAnswerFeedback",
                    },
                  },
                  if: { $gt: [{ $size: "$$languageMatch" }, 0] },
                  then: "$$languageMatch",
                },
              },
              vars: {
                languageMatch: {
                  $filter: {
                    as: "item",
                    cond: { $eq: ["$$item.language", args.language] },
                    input: "$wrongAnswerFeedback",
                  },
                },
              },
            },
          },
        },
      })

    return this.choiceQuestionModel.aggregate(pipeline)
  }
}
