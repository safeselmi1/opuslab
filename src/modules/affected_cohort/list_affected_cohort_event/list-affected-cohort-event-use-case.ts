import { Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"

import { EventDocument } from "../../../../database/mongo/models/event"
import { Models } from "../../../utils/constants"
import { ListCohortEventsResult } from "../../event/list_events/i-list-events-use-case"
import {
  IListAffectedCohortEventsUseCase,
  ListAffectedCohortEventsArgs,
  ListAffectedCohortEventsResult,
} from "./i-list-affected-cohort-event-use-case"

@Injectable()
export class ListAffectedCohortEventsUseCase
  implements IListAffectedCohortEventsUseCase
{
  constructor(
    @InjectModel(Models.events)
    private readonly eventsModel: Model<EventDocument>,
  ) {}

  async execute(
    args: ListAffectedCohortEventsArgs,
  ): Promise<ListAffectedCohortEventsResult> {
    const instructorOid = new Types.ObjectId(args.instructorId)
    const preferredLanguage =
      (args as any).preferredLanguage &&
      typeof (args as any).preferredLanguage === "string"
        ? (args as any).preferredLanguage
        : "en"

    const pipeline: any[] = [
      // 1) Match cohort
      { $match: { cohort: new Types.ObjectId(args.cohort) } },

      // 2) Populate cohort
      {
        $lookup: {
          as: "cohort",
          foreignField: "_id",
          from: "cohorts",
          localField: "cohort",
        },
      },
      { $unwind: "$cohort" },

      // 3) Normalize cohort.path and store language pref
      {
        $set: {
          _pathId: {
            $cond: [
              { $eq: [{ $type: "$cohort.path" }, "string"] },
              { $toObjectId: "$cohort.path" },
              "$cohort.path",
            ],
          },
          _prefLang: "en",
        },
      },

      // 4) Lookup Path into _path
      {
        $lookup: {
          as: "_path",
          foreignField: "_id",
          from: "paths",
          localField: "_pathId",
        },
      },
      {
        $unwind: {
          path: "$_path",
          preserveNullAndEmptyArrays: true,
        },
      },

      // 5) Reorder language arrays in _path (defaultLanguage first)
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

      // 6) Collapse _path.* to preferred language (fallback to defaultLanguage)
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

      // 7) Compute cohort label/description strings from filtered _path arrays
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

      // 8) Fetch event attendees and populate attendee.attendee from users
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

      // 9) Fetch followUpSession for this event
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

      // 10) Populate followUpSession.material from materials (supports material or materialId; string/ObjectId)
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
          // NOTE: if your materials are matched by _id, use foreignField: "_id"
          foreignField: "material",
          from: "materials",
          localField: "_matId",
        },
      },
      { $unwind: { path: "$_material", preserveNullAndEmptyArrays: true } },
      { $set: { "followUpSession.material": "$_material" } },
      { $unset: ["_material", "_matId"] },

      // 11) Populate followUpSession.material.material (the embedded referenced doc) from checkpoints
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

      // 12) Reorder + collapse language on the populated checkpoint (label, description, metaTags)
      {
        $set: {
          // Reorder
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
          // Collapse to preferred language (fallback to default)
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

      // 13) Assign the populated & language-processed checkpoint back
      { $set: { "followUpSession.material.material": "$_checkpoint" } },
      { $unset: ["_checkpoint", "_cpId"] },

      // 14) Finalize: move prepared _path into cohort.path and cleanup
      { $set: { "cohort.path": "$_path" } },
      { $unset: ["_path", "_pathId", "_prefLang"] },
    ]

    const raw = await this.eventsModel.aggregate(pipeline)
    return this.mapRawObject(raw)
  }

  private mapRawObject(raw: Array<any>): ListAffectedCohortEventsResult {
    return raw.map((item) => ({
      attendees: item.attendees.map((attendee: any) => ({
        attendee: {
          avatarURL: attendee.attendee?.avatarURL,
          createdAt: attendee.attendee?.createdAt
            ? new Date(attendee.attendee.createdAt)
            : undefined,
          email: attendee.attendee?.email,
          fullName: attendee.attendee?.fullName,
          isConfirmed: attendee.attendee?.isConfirmed,
          preferredLanguage: attendee.attendee?.preferredLanguage,
          role: attendee.attendee?.role,
          updatedAt: attendee.attendee?.updatedAt
            ? new Date(attendee.attendee.updatedAt)
            : undefined,
          userId: String(attendee.attendee?._id),
        },
        createdAt: attendee.createdAt
          ? new Date(attendee.createdAt)
          : undefined,
        event: String(attendee.event),
        role: attendee.role,
        updatedAt: attendee.updatedAt
          ? new Date(attendee.updatedAt)
          : undefined,
      })),
      cohort: {
        cohortId: item.cohort._id.toString(),
        createdAt: new Date(item.cohort.createdAt),
        endDate: item.cohort.endDate
          ? new Date(item.cohort.endDate)
          : undefined,
        instructorsCount: item.cohort.instructorsCount,
        name: item.cohort.name,
        path: {
          category: item.cohort.path.category,
          checkpointsCount: item.cohort.path.checkpointsCount,
          coverURL: item.cohort.path.coverURL,
          createdAt: new Date(item.cohort.path.createdAt),
          defaultLanguage: item.cohort.path.defaultLanguage,
          description: item.cohort.path.description,
          itemsCount: item.cohort.path.itemsCount,
          label: item.cohort.path.label,
          metaTags: item.cohort.path.metatags,
          pathId: item.cohort.path._id.toString(),
          quizzesCount: item.cohort.path.quizzesCount,
          rewardsCount: item.cohort.path.rewardsCount,
          skillsCount: item.cohort.path.skillsCount,
          slug: item.cohort.path.slug,
          superSkillsCount: item.cohort.path.superSkillsCount,
          updatedAt: new Date(item.cohort.path.updatedAt),
        },
        startDate: item.cohort.startDate,
        status: item.cohort.status,
        studentsCount: item.cohort.studentsCount,
        updatedAt: item.cohort.updatedAt,
      },
      conferenceURL: item.conferenceURL,
      createdAt: new Date(item.createdAt),
      endDate: new Date(item.endDate),
      eventId: item._id.toString(),
      followUpSession: {
        cohort: item.followUpSession.cohort?._id
          ? item.followUpSession.cohort._id.toString()
          : String(item.followUpSession.cohort),
        createdAt: new Date(item.followUpSession.createdAt),
        endDate: new Date(item.followUpSession.endDate),
        event: item.followUpSession.event.toString(),
        followUpSessionId: item.followUpSession._id.toString(),
        material: item.followUpSession.material
          ? {
              cohort: item.followUpSession.material.cohort._id.toString(),
              createdAt: new Date(item.followUpSession.material.createdAt),
              deadline: new Date(item.followUpSession.material.deadline),
              followUpSession:
                item.followUpSession.material.followUpSession.toString(),
              material: {
                checkpointId:
                  item.followUpSession.material.material._id.toString(),
                contentFileURL:
                  item.followUpSession.material.material.contentFileURL,
                createdAt: new Date(
                  item.followUpSession.material.material.createdAt,
                ),
                defaultLanguage:
                  item.followUpSession.material.material.defaultLanguage,
                description: item.followUpSession.material.material.description,
                difficulty: item.followUpSession.material.material.difficulty,
                id: item.followUpSession.material.material._id.toString(),
                label: item.followUpSession.material.material.label,
                metaTags: item.followUpSession.material.material.metaTags,
                score: item.followUpSession.material.material.score,
                slug: item.followUpSession.material.material.slug,
                updatedAt: new Date(
                  item.followUpSession.material.material.updatedAt,
                ),
              },
              materialId: item.followUpSession.material._id.toString(),
              startDate: new Date(item.followUpSession.material.startDate),
              status: item.followUpSession.material.status,
              title: item.followUpSession.material.title,
              updatedAt: new Date(item.followUpSession.material.updatedAt),
            }
          : undefined,
        startDate: new Date(item.followUpSession.startDate),
        status: item.followUpSession.status,
        title: item.followUpSession.title,
        updatedAt: new Date(item.followUpSession.updatedAt),
      },
      startDate: new Date(item.startDate),
      status: item.status,
      title: item.title,
      updatedAt: new Date(item.updatedAt),
    }))
  }
}
