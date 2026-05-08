import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, PipelineStage, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { CheckpointDocument } from "../../../../database/mongo/models/checkpoint"
import { formatPersistence } from "../../../utils/format-persistence"
import { Checkpoint } from "./checkpoint.domain"
import { CheckpointDTO } from "./checkpoint.dto"
import { GetCheckpointByIdArgs, ICheckpointRepo } from "./i-checkpoint.repo"

type BuildFilterAggregatorArgs = {
  checkpointId?: string
  language?: string
}

@Injectable()
export class CheckpointRepo implements ICheckpointRepo {
  constructor(
    @InjectModel(Models.checkpoints)
    private readonly checkpointModel: Model<CheckpointDocument>,
    @Inject(Mappers.checkpoint)
    private checkpointMapper: IMapper<Checkpoint, CheckpointDTO>,
  ) {}

  async getById(args: GetCheckpointByIdArgs): Promise<Checkpoint | null> {
    const [existingCheckpoint] = await this.aggregate({
      checkpointId: args.checkpointId,
      language: args.language,
    })

    return existingCheckpoint
      ? this.checkpointMapper.toDomain(existingCheckpoint)
      : null
  }

  async save(args: Checkpoint): Promise<void> {
    await this.checkpointModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.checkpointId) },
      formatPersistence(this.checkpointMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }

  private aggregate(args: BuildFilterAggregatorArgs) {
    const pipeline: Array<PipelineStage> = []

    if (args.checkpointId)
      pipeline.push({ $match: { _id: new Types.ObjectId(args.checkpointId) } })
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

    return this.checkpointModel.aggregate(pipeline)
  }
}
