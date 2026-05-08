import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { ICohortMemberRepo } from "../../cohort_member/config/i-cohort-member.repo"
import { CompletedQuiz } from "../../completed_quiz/config/completed-quiz.domain"
import { CompletedQuizDTO } from "../../completed_quiz/config/completed-quiz.dto"
import { ICompletedQuizRepo } from "../../completed_quiz/config/i-completed-quiz.repo"
import {
  IListAffectedCohortStudentQuizzesSubmissionsUseCase,
  ListAffectedCohortStudentQuizzesSubmissionsArgs,
  ListAffectedCohortStudentQuizzesSubmissionsResult,
} from "./i-list-affected-cohort-student-quizzes-submissions-use-case"

@Injectable()
export class ListAffectedCohortStudentQuizzesSubmissionsUseCase
  implements IListAffectedCohortStudentQuizzesSubmissionsUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.completedQuiz)
    private readonly completedQuizRepo: ICompletedQuizRepo,
    @Inject(Mappers.completedQuiz)
    private readonly completedQuizMapper: IMapper<
      CompletedQuiz,
      CompletedQuizDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListAffectedCohortStudentQuizzesSubmissionsArgs,
  ): Promise<ListAffectedCohortStudentQuizzesSubmissionsResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingInstructor) {
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t("common.errors.unauthorized_access"),
        status: HttpStatus.FORBIDDEN,
      })
    }

    const existingStudent = await this.cohortMemberRepo.get({
      cohortId: args.cohortId,
      studentId: args.studentId,
    })

    if (!existingStudent) {
      return Left.create({
        code: "cohort_member_not_found" as const,
        message: await this.translator.t(
          "common.errors.cohort_member_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const completedQuizzes = await this.completedQuizRepo.list({
      pathId: existingCohort.path,
      studentId: args.studentId,
    })

    const mappedCompletedQuizzes = completedQuizzes.map(
      this.completedQuizMapper.toDTO,
    )

    return Right.create(mappedCompletedQuizzes)
  }
}
