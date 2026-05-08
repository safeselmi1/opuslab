import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, PipelineStage, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { SkillDocument } from "../../../../database/mongo/models/skill"
import { formatPersistence } from "../../../utils/format-persistence"
import { GetSkillByIdArgs, ISkillRepo } from "./i-skill.repo"
import { Skill } from "./skill.domain"
import { SkillDTO } from "./skill.dto"

type BuildFilterAggregatorArgs = {
  language?: string
  skillId?: string
}

@Injectable()
export class SkillRepo implements ISkillRepo {
  constructor(
    @InjectModel(Models.skills)
    private readonly skillModel: Model<SkillDocument>,
    @Inject(Mappers.skill)
    private readonly skillMapper: IMapper<Skill, SkillDTO>,
  ) {}

  async getById(args: GetSkillByIdArgs): Promise<null | Skill> {
    const [existingSkill] = await this.aggregate({
      language: args.language,
      skillId: args.skillId,
    })

    return existingSkill ? this.skillMapper.toDomain(existingSkill) : null
  }

  async save(args: Skill): Promise<void> {
    await this.skillModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.skillId) },
      formatPersistence(this.skillMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }

  private aggregate(args: BuildFilterAggregatorArgs) {
    const pipeline: Array<PipelineStage> = []

    if (args.skillId)
      pipeline.push({ $match: { _id: new Types.ObjectId(args.skillId) } })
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

    return this.skillModel.aggregate(pipeline)
  }
}
