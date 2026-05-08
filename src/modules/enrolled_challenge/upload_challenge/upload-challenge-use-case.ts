import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment/moment"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { isFileLink } from "../../../utils/is-file-link"
import { IEnrolledChallengeRepo } from "../config/i-enrolled-challenge.repo"
import {
  IUploadChallengeUseCase,
  UploadChallengeArgs,
  UploadChallengeResult,
} from "./i-upload-challenge-use-case"

@Injectable()
export class UploadChallengeUseCase implements IUploadChallengeUseCase {
  constructor(
    @Inject(Repos.enrolledChallenge)
    private readonly enrolledChallengeRepo: IEnrolledChallengeRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: UploadChallengeArgs): Promise<UploadChallengeResult> {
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
        message: await this.translator.t("common.errors.challenge_rated"),
        status: HttpStatus.BAD_REQUEST,
      })

    const submittedAt = new Date()
    const passedTime = moment(submittedAt).diff(
      moment(existingEnrolledChallenge.startedAt),
      "seconds",
    )

    await this.enrolledChallengeRepo.save({
      ...existingEnrolledChallenge,
      passedTime,
      projectType: isFileLink(args.studentProjectURL),
      studentProjectURL: args.studentProjectURL,
      submittedAt,
    })

    await this.eventHub.send({
      activity: "upload-challenge",
      createdAt: new Date(),
      payload: {
        challengeId: args.challengeId,
        studentId: args.studentId,
      },
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.challenge_uploaded"),
      payload: {
        challengeId: args.challengeId,
        studentId: args.studentId,
      },
    })
  }
}
