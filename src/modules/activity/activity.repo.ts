import { InjectModel } from "@nestjs/mongoose"
import { Model, PipelineStage, Types } from "mongoose"

import { ActivityDocument } from "../../../database/mongo/models/activity"
import { Models } from "../../utils/constants"
import { Activity } from "./activity.domain"

export interface IActivityRepo {
  list(args: ListActivityArgs): Promise<Array<Activity>>
}

type ListActivityArgs = {
  actorId?: string
  endDate?: Date
  language?: string
  limit?: number
  page?: number
  pathId?: string
  query?: string
  startDate?: Date
}

export class ActivityRepo implements IActivityRepo {
  constructor(
    @InjectModel(Models.activities)
    private readonly activityModel: Model<ActivityDocument>,
  ) {}

  async list(args: ListActivityArgs): Promise<Array<Activity>> {
    const page = args.page || 1
    const limit = args.limit || 10
    const skip = (page - 1) * limit

    const pipeline: Array<PipelineStage> = []

    if (args.actorId)
      pipeline.push({ $match: { $actor: new Types.ObjectId(args.actorId) } })

    if (args.pathId)
      pipeline.push({
        $match: { "$context.path": new Types.ObjectId(args.pathId) },
      })

    if (args?.startDate)
      pipeline.push({ $match: { timestamp: { $gte: args.startDate } } })

    if (args?.endDate)
      pipeline.push({ $match: { timestamp: { $lte: args.endDate } } })

    pipeline.push({
      $addFields: {
        fallbackEn: {
          $filter: {
            as: "s",
            cond: { $eq: ["$$s.language", "en"] },
            input: "$statement",
          },
        },
        matchedStatement: {
          $cond: [
            {
              $and: [
                { $ne: [args.language, null] },
                { $ne: [args.language, undefined] },
              ],
            },
            {
              $filter: {
                as: "s",
                cond: { $eq: ["$$s.language", args.language] },
                input: "$statement",
              },
            },
            [],
          ],
        },
      },
    })

    pipeline.push({
      $addFields: {
        statement: {
          $cond: [
            { $gt: [{ $size: "$matchedStatement" }, 0] },
            "$matchedStatement",
            {
              $cond: [
                { $gt: [{ $size: "$fallbackEn" }, 0] },
                "$fallbackEn",
                {
                  $cond: [
                    { $gt: [{ $size: "$statement" }, 0] },
                    [{ $arrayElemAt: ["$statement", 0] }],
                    [],
                  ],
                },
              ],
            },
          ],
        },
      },
    })

    if (args.query)
      pipeline.push({
        $match: {
          "statement.content": {
            $options: "i",
            $regex: args.query,
          },
        },
      })

    pipeline.push({ $skip: skip })
    pipeline.push({ $limit: limit })

    pipeline.push({
      $project: {
        _id: 1,
        fallbackEn: 0,
        matchedStatement: 0,
        statement: 1,
      },
    })

    const activities = await this.activityModel.aggregate(pipeline)
    return activities.map(
      (activity) =>
        new Activity(
          activity._id.toString(),
          activity.statement.map((statement: any) => ({
            content: statement.content,
            language: statement.language,
          })),
        ),
    )
  }
}
