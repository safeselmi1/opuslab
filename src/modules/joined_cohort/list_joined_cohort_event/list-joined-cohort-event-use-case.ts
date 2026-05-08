import { Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"

import { EventDocument } from "../../../../database/mongo/models/event"
import { Models } from "../../../utils/constants"
import {
  IListJoinedCohortEventsUseCase,
  ListJoinedCohortEventsArgs,
  ListJoinedCohortEventsResult,
} from "./i-list-joined-cohort-event-use-case"

@Injectable()
export class ListJoinedCohortEventUseCase
  implements IListJoinedCohortEventsUseCase
{
  constructor(
    @InjectModel(Models.events)
    private readonly eventsModel: Model<EventDocument>,
  ) {}

  async execute(
    args: ListJoinedCohortEventsArgs,
  ): Promise<ListJoinedCohortEventsResult> {
    const cohortOid = Types.ObjectId.isValid(args.cohort)
      ? new Types.ObjectId(args.cohort)
      : null
    const studentOid = new Types.ObjectId(args.studentId)
    const preferredLanguage =
      args.preferredLanguage && typeof args.preferredLanguage === "string"
        ? args.preferredLanguage
        : "en"

    const pipeline: any[] = [
      {
        $match: cohortOid
          ? { $or: [{ cohort: cohortOid }, { cohortId: cohortOid }] }
          : { $or: [{ cohortId: args.cohort }] },
      },

      {
        $lookup: {
          as: "_cohortMember",
          from: "cohortMembers",
          let: { c1: "$cohort", c2: "$cohortId" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    {
                      $or: [
                        { $eq: ["$cohort", "$$c1"] },
                        { $eq: ["$cohort", "$$c2"] },
                      ],
                    },
                    { $eq: ["$student", studentOid] },
                  ],
                },
              },
            },
          ],
        },
      },
      { $match: { "_cohortMember.0": { $exists: true } } },

      // Join cohort
      {
        $lookup: {
          as: "cohort",
          from: "cohorts",
          let: { c1: "$cohort", c2: "$cohortId" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [{ $eq: ["$_id", "$$c1"] }, { $eq: ["$_id", "$$c2"] }],
                },
              },
            },
          ],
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
                      as: "x",
                      cond: { $eq: ["$$x.language", "$_path.defaultLanguage"] },
                      input: "$$arr",
                    },
                  },
                  {
                    $filter: {
                      as: "x",
                      cond: { $ne: ["$$x.language", "$_path.defaultLanguage"] },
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
                      as: "x",
                      cond: { $eq: ["$$x.language", "$_path.defaultLanguage"] },
                      input: "$$arr",
                    },
                  },
                  {
                    $filter: {
                      as: "x",
                      cond: { $ne: ["$$x.language", "$_path.defaultLanguage"] },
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
      // Expose derived label/description + embed path object back on cohort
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
          "cohort.path": "$_path",
        },
      },
      { $unset: ["_path", "_pathId", "_prefLang"] },
      // ----- /PATH -----

      // Attendees -> embed users
      {
        $lookup: {
          as: "attendees",
          foreignField: "event",
          from: "eventAttendees",
          localField: "_id",
        },
      },
      { $addFields: { attendees: { $ifNull: ["$attendees", []] } } },
      {
        $addFields: { _attendeeIds: { $ifNull: ["$attendees.attendee", []] } },
      },
      {
        $lookup: {
          as: "_users",
          from: "users",
          let: { ids: "$_attendeeIds" },
          pipeline: [
            { $match: { $expr: { $in: ["$_id", "$$ids"] } } },
            { $project: { password: 0 } },
          ],
        },
      },
      {
        $set: {
          attendees: {
            $map: {
              as: "a",
              in: {
                attendee: {
                  $first: {
                    $filter: {
                      as: "u",
                      cond: { $eq: ["$$u._id", "$$a.attendee"] },
                      input: "$_users",
                    },
                  },
                },
                createdAt: "$$a.createdAt",
                event: "$$a.event",
                role: "$$a.role",
                updatedAt: "$$a.updatedAt",
              },
              input: "$attendees",
            },
          },
        },
      },

      // Follow-up session (optional) + material + checkpoint
      {
        $lookup: {
          as: "followUpSession",
          foreignField: "event",
          from: "followUpSessions",
          localField: "_id",
        },
      },
      {
        $unwind: { path: "$followUpSession", preserveNullAndEmptyArrays: true },
      },

      { $addFields: { _matId: "$followUpSession.material" } },
      {
        $lookup: {
          as: "_material",
          foreignField: "material",
          from: "materials",
          localField: "_matId",
        },
      },
      {
        $set: {
          "followUpSession.material": {
            $ifNull: [{ $first: "$_material" }, null],
          },
        },
      },
      { $addFields: { _cpId: "$followUpSession.material.material" } },
      {
        $lookup: {
          as: "_checkpoint",
          from: "checkpoints",
          let: { id: "$_cpId" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [{ $ne: ["$$id", null] }, { $eq: ["$_id", "$$id"] }],
                },
              },
            },
          ],
        },
      },
      {
        $set: {
          "followUpSession.material.material": {
            $ifNull: [
              { $first: "$_checkpoint" },
              "$followUpSession.material.material",
            ],
          },
        },
      },

      // Cleanup
      {
        $project: {
          _attendeeIds: 0,
          _checkpoint: 0,
          _cohortMember: 0,
          _cpId: 0,
          _material: 0,
          _matId: 0,
          _users: 0,
        },
      },
    ]

    const raw = await this.eventsModel.aggregate(pipeline)
    return this.mapRawObject(raw)
  }

  private mapRawObject(raw: Array<any>): ListJoinedCohortEventsResult {
    const S = (v: any) => (v == null ? "" : String(v))
    const D = (v: any) => (v == null ? undefined : new Date(v))

    return (raw ?? []).map((item: any) => {
      const c = item?.cohort ?? {}
      const f = item?.followUpSession ?? null
      const mat = f?.material ?? null
      const cp = mat?.material ?? null

      return {
        attendees: (item?.attendees ?? []).map((a: any) => ({
          attendee: a?.attendee
            ? {
                avatarURL: a.attendee.avatarURL,
                createdAt: D(a.attendee.createdAt)!,
                email: a.attendee.email,
                fullName: a.attendee.fullName,
                isConfirmed: a.attendee.isConfirmed,
                preferredLanguage: a.attendee.preferredLanguage,
                role: a.attendee.role,
                updatedAt: D(a.attendee.updatedAt)!,
                userId: S(a.attendee._id),
              }
            : undefined,
          createdAt: D(a?.createdAt)!,
          event: S(a?.event),
          role: a?.role,
          updatedAt: D(a?.updatedAt)!,
        })),

        cohort: {
          cohortId: S(c?._id ?? item?.cohortId ?? item?.cohort),
          createdAt: D(c?.createdAt)!,
          endDate: D(c?.endDate),
          instructorsCount: c?.instructorsCount,
          name: c?.name,
          path: S(c?.path?._id ?? c?.path ?? ""),
          pathDescription: c?.description ?? null,
          pathLabel: c?.label ?? null,
          pathObject: c?.path
            ? {
                category: c.path.category,
                coverURL: c.path.coverURL,
                createdAt: c.path.createdAt ? D(c.path.createdAt) : undefined,
                defaultLanguage: c.path.defaultLanguage,
                description: c.path.description || [],
                label: c.path.label || [],
                metaTags: c.path.metaTags || [],
                pathId: S(c.path._id),
                quizzesCount: c.path.quizzesCount || 0,
                rewardsCount: c.path.rewardsCount || 0,
                skillsCount: c.path.skillsCount || 0,
                slug: c.path.slug,
                superSkillsCount: c.path.superSkillsCount || 0,
                updatedAt: c.path.updatedAt ? D(c.path.updatedAt) : undefined,
              }
            : undefined,
          startDate: D(c?.startDate)!,
          status: c?.status,
          studentsCount: c?.studentsCount,
          updatedAt: D(c?.updatedAt)!,
        },

        conferenceURL: item?.conferenceURL,
        createdAt: D(item?.createdAt)!,
        endDate: D(item?.endDate)!,
        eventId: S(item?._id),
        followUpSession: f
          ? {
              cohort: S(f?.cohort),
              createdAt: D(f?.createdAt)!,
              endDate: D(f?.endDate)!,
              event: S(f?.event),
              followUpSessionId: S(f?._id),
              material: mat
                ? {
                    cohort: S(mat?.cohort),
                    createdAt: D(mat?.createdAt)!,
                    deadline: D(mat?.deadline)!,
                    followUpSession: S(mat?.followUpSession),
                    material: cp
                      ? {
                          checkpointId: S(cp?._id),
                          createdAt: D(cp?.createdAt)!,
                          defaultLanguage: cp?.defaultLanguage,
                          difficulty: cp?.difficulty,
                          label: cp?.label,
                          metaTags: cp?.metaTags,
                          score: cp?.score,
                          slug: cp?.slug,
                          updatedAt: D(cp?.updatedAt)!,
                        }
                      : undefined,
                    updatedAt: D(mat?.updatedAt)!,
                  }
                : undefined,
              startDate: D(f?.startDate)!,
              status: f?.status,
              title: f?.title,
              updatedAt: D(f?.updatedAt)!,
            }
          : undefined,

        startDate: D(item?.startDate)!,
        status: item?.status,
        title: item?.title,
        updatedAt: D(item?.updatedAt)!,
      }
    })
  }
}
