import { Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"

import { EventDocument } from "../../../../database/mongo/models/event"
import { Models } from "../../../utils/constants"
import {
  IListCohortEventsUseCase,
  ListCohortEventsArgs,
  ListCohortEventsResult,
} from "./i-list-events-use-case"

@Injectable()
export class ListCohortEventsUseCase implements IListCohortEventsUseCase {
  constructor(
    @InjectModel(Models.events)
    private readonly eventsModel: Model<EventDocument>,
  ) {}

  async execute(args: ListCohortEventsArgs): Promise<ListCohortEventsResult> {
    const cohortId = new Types.ObjectId(args.cohort)
    const preferredLanguage = args.preferredLanguage || "en"

    const result = await this.eventsModel.aggregate([
      { $match: { cohort: cohortId } },

      {
        $lookup: {
          as: "cohort",
          foreignField: "_id",
          from: "cohorts",
          localField: "cohort",
        },
      },
      { $unwind: "$cohort" },

      {
        $set: {
          _pathId: {
            $cond: [
              { $eq: [{ $type: "$cohort.path" }, "string"] },
              { $toObjectId: "$cohort.path" },
              "$cohort.path",
            ],
          },
          _prefLang: preferredLanguage,
        },
      },

      {
        $lookup: {
          as: "_path",
          foreignField: "_id",
          from: "paths",
          localField: "_pathId",
        },
      },
      { $unwind: { path: "$_path", preserveNullAndEmptyArrays: true } },

      {
        $set: {
          "_path.description": {
            $let: {
              in: {
                $concatArrays: [
                  {
                    $filter: {
                      as: "item",
                      cond: {
                        $eq: ["$$item.language", "$_path.defaultLanguage"],
                      },
                      input: "$$arr",
                    },
                  },
                  {
                    $filter: {
                      as: "item",
                      cond: {
                        $ne: ["$$item.language", "$_path.defaultLanguage"],
                      },
                      input: "$$arr",
                    },
                  },
                ],
              },
              vars: { arr: { $ifNull: ["$_path.description", []] } },
            },
          },
          "_path.label": {
            $let: {
              in: {
                $concatArrays: [
                  {
                    $filter: {
                      as: "item",
                      cond: {
                        $eq: ["$$item.language", "$_path.defaultLanguage"],
                      },
                      input: "$$arr",
                    },
                  },
                  {
                    $filter: {
                      as: "item",
                      cond: {
                        $ne: ["$$item.language", "$_path.defaultLanguage"],
                      },
                      input: "$$arr",
                    },
                  },
                ],
              },
              vars: { arr: { $ifNull: ["$_path.label", []] } },
            },
          },
          "_path.metaTags": {
            $map: {
              as: "metaTagArray",
              in: {
                $let: {
                  in: {
                    $concatArrays: [
                      {
                        $filter: {
                          as: "m",
                          cond: {
                            $eq: ["$$m.language", "$_path.defaultLanguage"],
                          },
                          input: { $ifNull: ["$$arr", []] },
                        },
                      },
                      {
                        $filter: {
                          as: "m",
                          cond: {
                            $ne: ["$$m.language", "$_path.defaultLanguage"],
                          },
                          input: { $ifNull: ["$$arr", []] },
                        },
                      },
                    ],
                  },
                  vars: { arr: "$$metaTagArray" },
                },
              },
              input: { $ifNull: ["$_path.metaTags", []] },
            },
          },
        },
      },

      {
        $set: {
          "_path.description": {
            $let: {
              in: {
                $cond: [
                  {
                    $and: [
                      { $ifNull: ["$$lang", false] },
                      { $ne: ["$$lang", ""] },
                    ],
                  },
                  {
                    $let: {
                      in: {
                        $cond: [
                          { $gt: [{ $size: "$$pick" }, 0] },
                          "$$pick",
                          "$$defArr",
                        ],
                      },
                      vars: {
                        pick: {
                          $filter: {
                            as: "it",
                            cond: { $eq: ["$$it.language", "$$lang"] },
                            input: "$$arr",
                          },
                        },
                      },
                    },
                  },
                  "$$arr",
                ],
              },
              vars: {
                arr: { $ifNull: ["$_path.description", []] },
                defArr: {
                  $filter: {
                    as: "it",
                    cond: { $eq: ["$$it.language", "$_path.defaultLanguage"] },
                    input: { $ifNull: ["$_path.description", []] },
                  },
                },
                lang: "$_prefLang",
              },
            },
          },
          "_path.label": {
            $let: {
              in: {
                $cond: [
                  {
                    $and: [
                      { $ifNull: ["$$lang", false] },
                      { $ne: ["$$lang", ""] },
                    ],
                  },
                  {
                    $let: {
                      in: {
                        $cond: [
                          { $gt: [{ $size: "$$pick" }, 0] },
                          "$$pick",
                          "$$defArr",
                        ],
                      },
                      vars: {
                        pick: {
                          $filter: {
                            as: "it",
                            cond: { $eq: ["$$it.language", "$$lang"] },
                            input: "$$arr",
                          },
                        },
                      },
                    },
                  },
                  "$$arr",
                ],
              },
              vars: {
                arr: { $ifNull: ["$_path.label", []] },
                defArr: {
                  $filter: {
                    as: "it",
                    cond: { $eq: ["$$it.language", "$_path.defaultLanguage"] },
                    input: { $ifNull: ["$_path.label", []] },
                  },
                },
                lang: "$_prefLang",
              },
            },
          },
          "_path.metaTags": {
            $map: {
              as: "metaTagArray",
              in: {
                $let: {
                  in: {
                    $cond: [
                      {
                        $and: [
                          { $ifNull: ["$$lang", false] },
                          { $ne: ["$$lang", ""] },
                        ],
                      },
                      {
                        $let: {
                          in: {
                            $cond: [
                              { $gt: [{ $size: "$$pick" }, 0] },
                              "$$pick",
                              "$$defArr",
                            ],
                          },
                          vars: {
                            pick: {
                              $filter: {
                                as: "m",
                                cond: { $eq: ["$$m.language", "$$lang"] },
                                input: "$$arr",
                              },
                            },
                          },
                        },
                      },
                      {
                        $concatArrays: [
                          {
                            $filter: {
                              as: "m",
                              cond: {
                                $eq: ["$$m.language", "$_path.defaultLanguage"],
                              },
                              input: "$$arr",
                            },
                          },
                          {
                            $filter: {
                              as: "m",
                              cond: {
                                $ne: ["$$m.language", "$_path.defaultLanguage"],
                              },
                              input: "$$arr",
                            },
                          },
                        ],
                      },
                    ],
                  },
                  vars: {
                    arr: { $ifNull: ["$$metaTagArray", []] },
                    defArr: {
                      $filter: {
                        as: "m",
                        cond: {
                          $eq: ["$$m.language", "$_path.defaultLanguage"],
                        },
                        input: { $ifNull: ["$$metaTagArray", []] },
                      },
                    },
                    lang: "$_prefLang",
                  },
                },
              },
              input: { $ifNull: ["$_path.metaTags", []] },
            },
          },
        },
      },

      {
        $set: {
          "cohort.description": {
            $let: {
              in: { $ifNull: ["$$first.content", null] },
              vars: {
                first: { $first: { $ifNull: ["$_path.description", []] } },
              },
            },
          },
          "cohort.label": {
            $let: {
              in: { $ifNull: ["$$first.content", null] },
              vars: { first: { $first: { $ifNull: ["$_path.label", []] } } },
            },
          },
        },
      },

      {
        $lookup: {
          as: "attendees",
          from: "eventAttendees",
          let: { evId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: [
                    "$$evId",
                    {
                      $cond: [
                        { $eq: [{ $type: "$event" }, "string"] },
                        { $toObjectId: "$event" },
                        "$event",
                      ],
                    },
                  ],
                },
              },
            },
            {
              $set: {
                _userId: {
                  $cond: [
                    { $eq: [{ $type: "$attendee" }, "string"] },
                    { $toObjectId: "$attendee" },
                    "$attendee",
                  ],
                },
              },
            },
            {
              $lookup: {
                as: "_user",
                foreignField: "_id",
                from: "users",
                localField: "_userId",
              },
            },
            { $unwind: { path: "$_user", preserveNullAndEmptyArrays: true } },
            { $set: { attendee: "$_user" } },
            { $unset: ["_user", "_userId"] },
          ],
        },
      },

      {
        $lookup: {
          as: "followUpSession",
          from: "followUpSessions",
          let: { evId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: [
                    "$$evId",
                    {
                      $cond: [
                        { $eq: [{ $type: "$event" }, "string"] },
                        { $toObjectId: "$event" },
                        "$event",
                      ],
                    },
                  ],
                },
              },
            },
          ],
        },
      },
      {
        $unwind: { path: "$followUpSession", preserveNullAndEmptyArrays: true },
      },

      {
        $set: {
          _matId: {
            $let: {
              in: {
                $cond: [
                  { $and: [{ $ne: ["$$m", null] }, { $ne: ["$$m", ""] }] },
                  {
                    $cond: [
                      {
                        $eq: [{ $type: "$followUpSession.material" }, "string"],
                      },
                      { $toObjectId: "$followUpSession.material" },
                      "$followUpSession.material",
                    ],
                  },
                  {
                    $cond: [
                      {
                        $and: [
                          { $ne: ["$$mid", null] },
                          { $ne: ["$$mid", ""] },
                        ],
                      },
                      {
                        $cond: [
                          {
                            $eq: [
                              { $type: "$followUpSession.materialId" },
                              "string",
                            ],
                          },
                          { $toObjectId: "$followUpSession.materialId" },
                          "$followUpSession.materialId",
                        ],
                      },
                      null,
                    ],
                  },
                ],
              },
              vars: {
                m: "$followUpSession.material",
                mid: "$followUpSession.materialId",
              },
            },
          },
        },
      },
      {
        $lookup: {
          as: "_material",
          foreignField: "material",
          from: "materials",
          localField: "_matId",
        },
      },
      { $unwind: { path: "$_material", preserveNullAndEmptyArrays: true } },
      { $set: { "followUpSession.material": "$_material" } },
      { $unset: ["_material", "_matId"] },

      {
        $set: {
          _cpId: {
            $cond: [
              {
                $and: [
                  { $ne: ["$followUpSession.material.material", null] },
                  { $ne: ["$followUpSession.material.material", ""] },
                ],
              },
              {
                $cond: [
                  {
                    $eq: [
                      { $type: "$followUpSession.material.material" },
                      "string",
                    ],
                  },
                  { $toObjectId: "$followUpSession.material.material" },
                  "$followUpSession.material.material",
                ],
              },
              null,
            ],
          },
        },
      },
      {
        $lookup: {
          as: "_checkpoint",
          foreignField: "_id",
          from: "checkpoints",
          localField: "_cpId",
        },
      },
      { $unwind: { path: "$_checkpoint", preserveNullAndEmptyArrays: true } },

      {
        $set: {
          "_checkpoint.description": {
            $let: {
              in: {
                $concatArrays: [
                  {
                    $filter: {
                      as: "i",
                      cond: {
                        $eq: ["$$i.language", "$_checkpoint.defaultLanguage"],
                      },
                      input: "$$arr",
                    },
                  },
                  {
                    $filter: {
                      as: "i",
                      cond: {
                        $ne: ["$$i.language", "$_checkpoint.defaultLanguage"],
                      },
                      input: "$$arr",
                    },
                  },
                ],
              },
              vars: { arr: { $ifNull: ["$_checkpoint.description", []] } },
            },
          },
          "_checkpoint.label": {
            $let: {
              in: {
                $concatArrays: [
                  {
                    $filter: {
                      as: "i",
                      cond: {
                        $eq: ["$$i.language", "$_checkpoint.defaultLanguage"],
                      },
                      input: "$$arr",
                    },
                  },
                  {
                    $filter: {
                      as: "i",
                      cond: {
                        $ne: ["$$i.language", "$_checkpoint.defaultLanguage"],
                      },
                      input: "$$arr",
                    },
                  },
                ],
              },
              vars: { arr: { $ifNull: ["$_checkpoint.label", []] } },
            },
          },
          "_checkpoint.metaTags": {
            $map: {
              as: "metaTagArray",
              in: {
                $let: {
                  in: {
                    $concatArrays: [
                      {
                        $filter: {
                          as: "m",
                          cond: {
                            $eq: [
                              "$$m.language",
                              "$_checkpoint.defaultLanguage",
                            ],
                          },
                          input: { $ifNull: ["$$arr", []] },
                        },
                      },
                      {
                        $filter: {
                          as: "m",
                          cond: {
                            $ne: [
                              "$$m.language",
                              "$_checkpoint.defaultLanguage",
                            ],
                          },
                          input: { $ifNull: ["$$arr", []] },
                        },
                      },
                    ],
                  },
                  vars: { arr: "$$metaTagArray" },
                },
              },
              input: { $ifNull: ["$_checkpoint.metaTags", []] },
            },
          },
        },
      },
      {
        $set: {
          "_checkpoint.description": {
            $let: {
              in: {
                $cond: [
                  {
                    $and: [
                      { $ifNull: ["$$lang", false] },
                      { $ne: ["$$lang", ""] },
                    ],
                  },
                  {
                    $let: {
                      in: {
                        $cond: [
                          { $gt: [{ $size: "$$pick" }, 0] },
                          "$$pick",
                          "$$defArr",
                        ],
                      },
                      vars: {
                        pick: {
                          $filter: {
                            as: "it",
                            cond: { $eq: ["$$it.language", "$$lang"] },
                            input: "$$arr",
                          },
                        },
                      },
                    },
                  },
                  "$$arr",
                ],
              },
              vars: {
                arr: { $ifNull: ["$_checkpoint.description", []] },
                defArr: {
                  $filter: {
                    as: "it",
                    cond: {
                      $eq: ["$$it.language", "$_checkpoint.defaultLanguage"],
                    },
                    input: { $ifNull: ["$_checkpoint.description", []] },
                  },
                },
                lang: "$_prefLang",
              },
            },
          },
          "_checkpoint.label": {
            $let: {
              in: {
                $cond: [
                  {
                    $and: [
                      { $ifNull: ["$$lang", false] },
                      { $ne: ["$$lang", ""] },
                    ],
                  },
                  {
                    $let: {
                      in: {
                        $cond: [
                          { $gt: [{ $size: "$$pick" }, 0] },
                          "$$pick",
                          "$$defArr",
                        ],
                      },
                      vars: {
                        pick: {
                          $filter: {
                            as: "it",
                            cond: { $eq: ["$$it.language", "$$lang"] },
                            input: "$$arr",
                          },
                        },
                      },
                    },
                  },
                  "$$arr",
                ],
              },
              vars: {
                arr: { $ifNull: ["$_checkpoint.label", []] },
                defArr: {
                  $filter: {
                    as: "it",
                    cond: {
                      $eq: ["$$it.language", "$_checkpoint.defaultLanguage"],
                    },
                    input: { $ifNull: ["$_checkpoint.label", []] },
                  },
                },
                lang: "$_prefLang",
              },
            },
          },
          "_checkpoint.metaTags": {
            $map: {
              as: "metaTagArray",
              in: {
                $let: {
                  in: {
                    $cond: [
                      {
                        $and: [
                          { $ifNull: ["$$lang", false] },
                          { $ne: ["$$lang", ""] },
                        ],
                      },
                      {
                        $let: {
                          in: {
                            $cond: [
                              { $gt: [{ $size: "$$pick" }, 0] },
                              "$$pick",
                              "$$defArr",
                            ],
                          },
                          vars: {
                            pick: {
                              $filter: {
                                as: "m",
                                cond: { $eq: ["$$m.language", "$$lang"] },
                                input: "$$arr",
                              },
                            },
                          },
                        },
                      },
                      {
                        $concatArrays: [
                          {
                            $filter: {
                              as: "m",
                              cond: {
                                $eq: [
                                  "$$m.language",
                                  "$_checkpoint.defaultLanguage",
                                ],
                              },
                              input: "$$arr",
                            },
                          },
                          {
                            $filter: {
                              as: "m",
                              cond: {
                                $ne: [
                                  "$$m.language",
                                  "$_checkpoint.defaultLanguage",
                                ],
                              },
                              input: "$$arr",
                            },
                          },
                        ],
                      },
                    ],
                  },
                  vars: {
                    arr: { $ifNull: ["$$metaTagArray", []] },
                    defArr: {
                      $filter: {
                        as: "m",
                        cond: {
                          $eq: ["$$m.language", "$_checkpoint.defaultLanguage"],
                        },
                        input: { $ifNull: ["$$metaTagArray", []] },
                      },
                    },
                    lang: "$_prefLang",
                  },
                },
              },
              input: { $ifNull: ["$_checkpoint.metaTags", []] },
            },
          },
        },
      },

      { $set: { "followUpSession.material.material": "$_checkpoint" } },
      { $unset: ["_checkpoint", "_cpId"] },

      { $set: { "cohort.path": "$_path" } },
      { $unset: ["_path", "_pathId", "_prefLang"] },
    ])

    return result.map((item: any) => ({
      attendees: (item.attendees || []).map((a: any) => ({
        attendee: {
          avatarURL: a.attendee?.avatarURL,
          createdAt: a.attendee?.createdAt
            ? new Date(a.attendee.createdAt)
            : undefined,
          email: a.attendee?.email,
          fullName: a.attendee?.fullName,
          isConfirmed: a.attendee?.isConfirmed,
          preferredLanguage: a.attendee?.preferredLanguage,
          role: a.attendee?.role,
          updatedAt: a.attendee?.updatedAt
            ? new Date(a.attendee.updatedAt)
            : undefined,
          userId: String(a.attendee?._id),
        },
        createdAt: a.createdAt ? new Date(a.createdAt) : undefined,
        event: String(a.event),
        role: a.role,
        updatedAt: a.updatedAt ? new Date(a.updatedAt) : undefined,
      })),
      cohort: {
        cohortId: String(item.cohort?._id),
        createdAt: item.cohort?.createdAt
          ? new Date(item.cohort.createdAt)
          : undefined,
        endDate: item.cohort?.endDate
          ? new Date(item.cohort.endDate)
          : undefined,
        instructorsCount: item.cohort?.instructorsCount,
        name: item.cohort?.name,
        path: String(item.cohort?.path?._id ?? item.cohort?.path ?? ""),
        pathDescription: item.cohort?.description ?? null,
        pathLabel: item.cohort?.label ?? null,
        pathObject: item.cohort?.path
          ? {
              category: item.cohort.path.category,
              coverURL: item.cohort.path.coverURL,
              createdAt: item.cohort.path.createdAt
                ? new Date(item.cohort.path.createdAt)
                : undefined,
              defaultLanguage: item.cohort.path.defaultLanguage,
              description: item.cohort.path.description || [],
              label: item.cohort.path.label || [],
              pathId: String(item.cohort.path._id),
              quizzesCount: item.cohort.path.quizzesCount || 0,
              rewardsCount: item.cohort.path.rewardsCount || 0,
              skillsCount: item.cohort.path.skillsCount || 0,
              slug: item.cohort.path.slug,
              superSkillsCount: item.cohort.path.superSkillsCount || 0,
              updatedAt: item.cohort.path.updatedAt
                ? new Date(item.cohort.path.updatedAt)
                : undefined,
            }
          : undefined,
        startDate: item.cohort?.startDate
          ? new Date(item.cohort.startDate)
          : undefined,
        status: item.cohort?.status,
        studentsCount:
          item.cohort?.studentsCount ?? item.cohort?.studentCount ?? 0,
        updatedAt: item.cohort?.updatedAt
          ? new Date(item.cohort.updatedAt)
          : undefined,
      },
      conferenceURL: item.conferenceURL,
      createdAt: item.createdAt ? new Date(item.createdAt) : undefined,
      endDate: item.endDate ? new Date(item.endDate) : undefined,
      eventId: String(item._id),
      followUpSession: item.followUpSession
        ? {
            cohort: String(item.followUpSession.cohort),
            createdAt: item.followUpSession.createdAt
              ? new Date(item.followUpSession.createdAt)
              : undefined,
            endDate: item.followUpSession.endDate
              ? new Date(item.followUpSession.endDate)
              : undefined,
            event: String(item.followUpSession.event),
            followUpSessionId: String(item.followUpSession._id),
            material: item.followUpSession.material
              ? {
                  cohort: String(item.followUpSession.material.cohort),
                  createdAt: item.followUpSession.material.createdAt
                    ? new Date(item.followUpSession.material.createdAt)
                    : undefined,
                  deadline: item.followUpSession.material.deadline
                    ? new Date(item.followUpSession.material.deadline)
                    : undefined,
                  followUpSession: String(
                    item.followUpSession.material.followUpSession ?? "",
                  ),
                  material: item.followUpSession.material.material
                    ? {
                        checkpointId: String(
                          item.followUpSession.material.material._id,
                        ),
                        createdAt: item.followUpSession.material.material
                          .createdAt
                          ? new Date(
                              item.followUpSession.material.material.createdAt,
                            )
                          : undefined,
                        defaultLanguage:
                          item.followUpSession.material.material
                            .defaultLanguage,
                        difficulty:
                          item.followUpSession.material.material.difficulty,
                        label: item.followUpSession.material.material.label,
                        metaTags:
                          item.followUpSession.material.material.metaTags,
                        score: item.followUpSession.material.material.score,
                        slug: item.followUpSession.material.material.slug,
                        updatedAt: item.followUpSession.material.material
                          .updatedAt
                          ? new Date(
                              item.followUpSession.material.material.updatedAt,
                            )
                          : undefined,
                      }
                    : undefined,
                  updatedAt: item.followUpSession.material.updatedAt
                    ? new Date(item.followUpSession.material.updatedAt)
                    : undefined,
                }
              : undefined,
            startDate: item.followUpSession.startDate
              ? new Date(item.followUpSession.startDate)
              : undefined,
            status: item.followUpSession.status,
            title: item.followUpSession.title,
            updatedAt: item.followUpSession.updatedAt
              ? new Date(item.followUpSession.updatedAt)
              : undefined,
          }
        : undefined,
      startDate: item.startDate ? new Date(item.startDate) : undefined,
      status: item.status,
      title: item.title,
      updatedAt: item.updatedAt ? new Date(item.updatedAt) : undefined,
    })) as ListCohortEventsResult
  }
}
