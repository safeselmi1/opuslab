import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChallengeRepo } from "../../challenge/config/i-challenge.repo"
import { IStatisticsRepo } from "../../statistics/config/i-statistics.repo"
import { IEnrolledChallengeRepo } from "../config/i-enrolled-challenge.repo"
import {
  IStartChallengeUseCase,
  StartChallengeArgs,
  StartChallengeResult,
} from "./i-start-challenge-use-case"

@Injectable()
export class StartChallengeUseCase implements IStartChallengeUseCase {
  constructor(
    @Inject(Repos.enrolledChallenge)
    private readonly enrolledChallengeRepo: IEnrolledChallengeRepo,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    @Inject(Repos.statistics) private readonly statisticsRepo: IStatisticsRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: StartChallengeArgs): Promise<StartChallengeResult> {
    const existingChallenge = await this.challengeRepo.getById({
      challengeId: args.challengeId,
    })

    if (!existingChallenge)
      return Left.create({
        code: "challenge_not_found" as const,
        message: await this.translator.t("common.errors.challenge_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const enrolledChallenge = await this.enrolledChallengeRepo.get({
      challengeId: args.challengeId,
      studentId: args.studentId,
    })

    if (enrolledChallenge)
      return Left.create({
        code: "challenge_already_enrolled" as const,
        message: await this.translator.t(
          "common.errors.challenge_already_enrolled",
        ),
        status: HttpStatus.CONFLICT,
      })

    const requiredScore = existingChallenge.requiredScore
    const existingStatistics = await this.statisticsRepo.get(args.studentId)
    if (!existingStatistics || existingStatistics.score < requiredScore)
      return Left.create({
        code: "score_insufficient" as const,
        message: await this.translator.t("common.errors.score_is_insufficient"),
        status: HttpStatus.BAD_REQUEST,
      })

    const startedAt = new Date()
    await this.enrolledChallengeRepo.save({
      challenge: args.challengeId,
      isCompleted: false,
      isRated: false,
      passedTime: 0,
      score: 0,
      startedAt,
      student: args.studentId,
      submittedAt: undefined,
    })

    await this.statisticsRepo.update({
      ...existingStatistics,
      score: existingStatistics
        ? existingStatistics.score + -1 * requiredScore
        : -1 * requiredScore,
    })

    await this.eventHub.send({
      activity: "start-challenge",
      createdAt: new Date(),
      payload: {
        challengeId: args.challengeId,
        studentId: args.studentId,
      },
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.challenge_started"),
      payload: { challengeId: args.challengeId, studentId: args.studentId },
    })
  }
}
