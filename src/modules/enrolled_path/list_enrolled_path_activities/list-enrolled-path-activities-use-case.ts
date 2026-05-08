import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ActivityRepo } from "../../activity/activity.repo"
import { UserRepo } from "../../user/config/user.repo"
import { IEnrolledPathRepo } from "../config/i-enrolled-path.repo"
import {
  IListEnrolledPathActivitiesUseCase,
  ListEnrolledPathActivitiesArgs,
  ListEnrolledPathActivitiesResult,
} from "./i-list-enrolled-path-activities-use-case"

@Injectable()
export class ListEnrolledPathActivitiesUseCase
  implements IListEnrolledPathActivitiesUseCase
{
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.activity) private readonly activityRepo: ActivityRepo,
    @Inject(Repos.user) private readonly userRepo: UserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListEnrolledPathActivitiesArgs,
  ): Promise<ListEnrolledPathActivitiesResult> {
    const existingEnrolledPath = await this.enrolledPathRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingEnrolledPath)
      return Left.create({
        code: "path_not_enrolled" as const,
        message: await this.translator.t("common.errors.not_enrolled"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingUser = await this.userRepo.getById(args.studentId)

    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const activities = await this.activityRepo.list({
      ...args,
      actorId: args.studentId,
      language: existingUser.preferredLanguage,
      pathId: args.pathId,
    })

    return Right.create(activities)
  }
}
