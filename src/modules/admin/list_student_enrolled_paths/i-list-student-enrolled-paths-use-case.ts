import { Either } from "../../../utils/either"
import { UserNotFound } from "../../../utils/types"
import { EnrolledPathDTO } from "../../enrolled_path/config/enrolled-path.dto"

export interface IListStudentEnrolledPathsUseCase {
  execute(studentId: string): Promise<ListStudentEnrolledPathsResult>
}

export type ListStudentEnrolledPathsResult = Either<
  UserNotFound,
  Array<EnrolledPathDTO>
>
