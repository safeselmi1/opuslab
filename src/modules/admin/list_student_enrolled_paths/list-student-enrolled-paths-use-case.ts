import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { EnrolledPath } from "../../enrolled_path/config/enrolled-path.domain"
import { EnrolledPathDTO } from "../../enrolled_path/config/enrolled-path.dto"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IListStudentEnrolledPathsUseCase,
  ListStudentEnrolledPathsResult,
} from "./i-list-student-enrolled-paths-use-case"

@Injectable()
export class ListStudentEnrolledPathsUseCase
  implements IListStudentEnrolledPathsUseCase
{
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Mappers.enrolledPath)
    private readonly enrolledPathMapper: IMapper<EnrolledPath, EnrolledPathDTO>,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(studentId: string): Promise<ListStudentEnrolledPathsResult> {
    const existingUser = await this.userRepo.getById(studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.student_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const enrolledPaths = await this.enrolledPathRepo.listByStudentId(studentId)
    const mappedEnrolledPaths = enrolledPaths.map(this.enrolledPathMapper.toDTO)
    return Right.create(mappedEnrolledPaths)
  }
}
