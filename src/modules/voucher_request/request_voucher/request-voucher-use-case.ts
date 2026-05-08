import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IVoucherRequestRepo } from "../config/i-voucher-request.repo"
import {
  IRequestVoucherUseCase,
  RequestVoucherArgs,
  RequestVoucherResult,
} from "./i-request-voucher-use-case"

@Injectable()
export class RequestVoucherUseCase implements IRequestVoucherUseCase {
  constructor(
    @Inject(Repos.voucherRequest)
    private readonly voucherRequestRepo: IVoucherRequestRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: RequestVoucherArgs): Promise<RequestVoucherResult> {
    for (const path of args.paths) {
      const existingPath = await this.pathRepo.getById({ pathId: path })
      if (!existingPath)
        return Left.create({
          code: "path_not_found",
          message: `Path ${path} not found`,
          status: HttpStatus.NOT_FOUND,
        })

      const existingEnrolledPath = await this.enrolledPathRepo.get({
        pathId: path,
        studentId: args.studentId,
      })

      if (existingEnrolledPath)
        return Left.create({
          code: "path_already_enrolled",
          message: `Path ${path} already enrolled`,
          status: HttpStatus.CONFLICT,
        })
    }

    const voucherRequestId = generateId()
    const creationDate = new Date()

    await this.voucherRequestRepo.save({
      createdAt: creationDate,
      paths: args.paths,
      status: "pending",
      student: args.studentId,
      updatedAt: creationDate,
      voucherRequestId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.voucher_requested_successfully",
      ),
      payload: {
        paths: args.paths,
        studentId: args.studentId,
        voucherRequestId,
      },
    })
  }
}
