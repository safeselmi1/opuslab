import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, PipelineStage, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { SuperSkillDocument } from "../../../../database/mongo/models/super-skill"
import { formatPersistence } from "../../../utils/format-persistence"
import { GetSuperSkillByIdArgs, ISuperSkillRepo } from "./i-super-skill.repo"
import { SuperSkill } from "./super-skill.domain"
import { SuperSkillDTO } from "./super-skill.dto"

type BuildFilterAggregatorArgs = {
  language?: string
  superSkillId?: string
}

@Injectable()
export class SuperSkillRepo implements ISuperSkillRepo {
  constructor(
    @InjectModel(Models.superSkills)
    private readonly superSkillModel: Model<SuperSkillDocument>,
    @Inject(Mappers.superSkill)
    private readonly superSkillMapper: IMapper<SuperSkill, SuperSkillDTO>,
  ) {}

  async getById(args: GetSuperSkillByIdArgs): Promise<null | SuperSkill> {
    const [existingSuperSkill] = await this.aggregate({
      language: args.language,
      superSkillId: args.superSkillId,
    })

    return existingSuperSkill
      ? this.superSkillMapper.toDomain(existingSuperSkill)
      : null
  }

  async save(args: SuperSkill): Promise<void> {
    await this.superSkillModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.superSkillId) },
      formatPersistence(this.superSkillMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }

  private aggregate(args: BuildFilterAggregatorArgs) {
    const pipeline: Array<PipelineStage> = []

    if (args.superSkillId)
      pipeline.push({ $match: { _id: new Types.ObjectId(args.superSkillId) } })
    pipeline.push({ $match: { deletedAt: { $exists: false } } })

    if (!args.language)
      pipeline.push({
        $set: {
          contentFileURL: {
            $concatArrays: [
              {
                $filter: {
                  as: "item",
                  cond: {
                    $eq: ["$$item.language", "$defaultLanguage"],
                  },
                  input: "$contentFileURL",
                },
              },
              {
                $filter: {
                  as: "item",
                  cond: {
                    $ne: ["$$item.language", "$defaultLanguage"],
                  },
                  input: "$contentFileURL",
                },
              },
            ],
          },
          label: {
            $concatArrays: [
              {
                $filter: {
                  as: "item",
                  cond: {
                    $eq: ["$$item.language", "$defaultLanguage"],
                  },
                  input: "$label",
                },
              },
              {
                $filter: {
                  as: "item",
                  cond: {
                    $ne: ["$$item.language", "$defaultLanguage"],
                  },
                  input: "$label",
                },
              },
            ],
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
        },
      })

    if (args.language)
      pipeline.push({
        $set: {
          contentFileURL: {
            $let: {
              in: {
                $cond: {
                  else: {
                    $filter: {
                      as: "item",
                      cond: { $eq: ["$$item.language", "$defaultLanguage"] },
                      input: "$contentFileURL",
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
                    input: "$contentFileURL",
                  },
                },
              },
            },
          },
          label: {
            $let: {
              in: {
                $cond: {
                  else: {
                    $filter: {
                      as: "item",
                      cond: { $eq: ["$$item.language", "$defaultLanguage"] },
                      input: "$label",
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
                    input: "$label",
                  },
                },
              },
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
        },
      })

    return this.superSkillModel.aggregate(pipeline)
  }
}
