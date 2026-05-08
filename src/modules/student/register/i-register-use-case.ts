import { Either } from "src/utils/either"
import { SuccessMessage, UserAlreadyExist } from "src/utils/types"

export interface IRegisterUseCase {
  execute(args: RegisterArgs): Promise<RegisterResult>
}

export type RegisterArgs = {
  email: string
  fullName: string
  password: string
}
export type RegisterResult = Either<UserAlreadyExist, SuccessMessage>
