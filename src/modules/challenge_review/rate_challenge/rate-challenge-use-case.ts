import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"
import { IEventHub } from "src/providers/event-hub"

import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChallengeRepo } from "../../challenge/config/i-challenge.repo"
import { IEnrolledChallengeRepo } from "../../enrolled_challenge/config/i-enrolled-challenge.repo"
import { IStatisticsRepo } from "../../statistics/config/i-statistics.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IRateChallengeUseCase,
  RateChallengeArgs,
  RateChallengeResult,
} from "./i-rate-challenge-use-case"

@Injectable()
export class RateChallengeUseCase implements IRateChallengeUseCase {
  constructor(
    @Inject(Repos.enrolledChallenge)
    private readonly enrolledChallengeRepo: IEnrolledChallengeRepo,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.statistics) private readonly statisticsRepo: IStatisticsRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: RateChallengeArgs): Promise<RateChallengeResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.student_not_exist"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingChallenge = await this.challengeRepo.getById({
      challengeId: args.challengeId,
    })

    if (!existingChallenge)
      return Left.create({
        code: "challenge_not_found" as const,
        message: await this.translator.t(
          "common.errors.challenge_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const existingEnrolledChallenge = await this.enrolledChallengeRepo.get({
      challengeId: args.challengeId,
      studentId: args.studentId,
    })

    if (!existingEnrolledChallenge)
      return Left.create({
        code: "challenge_not_enrolled" as const,
        message: await this.translator.t(
          "common.errors.challenge_not_enrolled",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    if (existingEnrolledChallenge.isRated)
      return Left.create({
        code: "challenge_rated" as const,
        message: await this.translator.t(
          "common.errors.challenge_already_rated",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    await this.enrolledChallengeRepo.save({
      ...existingEnrolledChallenge,
      feedbackDocumentURL: args.feedbackDocumentURL,
      isCompleted: true,
      isRated: true,
      score: existingEnrolledChallenge.score + args.rate,
    })

    const existingStatistics = await this.statisticsRepo.get(args.studentId)

    await this.statisticsRepo.update({
      score: existingStatistics
        ? existingStatistics.score + args.rate
        : args.rate,
      student: existingStatistics ? existingStatistics.student : args.studentId,
    })

    await this.eventHub.send({
      activity: "rate-challenge",
      createdAt: new Date(),
      payload: {
        challengeId: args.challengeId,
        studentId: args.studentId,
      },
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.challenge_rated_successfully",
      ),
      payload: { challengeId: args.challengeId, studentId: args.studentId },
    })
  }
}
