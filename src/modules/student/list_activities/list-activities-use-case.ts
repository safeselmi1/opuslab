import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ActivityRepo } from "../../activity/activity.repo"
import { UserRepo } from "../../user/config/user.repo"
import {
  IListActivitiesUseCase,
  ListActivitiesArgs,
  ListActivitiesResult,
} from "./i-list-activities-use-case"

@Injectable()
export class ListActivitiesUseCase implements IListActivitiesUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: UserRepo,
    @Inject(Repos.activity) private readonly activityRepo: ActivityRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: ListActivitiesArgs): Promise<ListActivitiesResult> {
    const existingUser = await this.userRepo.getById(args.studentId)

    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const activities = await this.activityRepo.list({
      actorId: args.studentId,
      endDate: args.endDate,
      language: existingUser.preferredLanguage,
      limit: args.limit,
      page: args.page,
      query: args.query,
      startDate: args.startDate,
    })

    return Right.create(activities)
  }
}
