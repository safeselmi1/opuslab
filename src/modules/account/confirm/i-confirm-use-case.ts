import { Either } from "../../../utils/either"
import {
  ExpiredInvalidCode,
  SuccessMessage,
  UserNotFound,
} from "../../../utils/types"

export type ConfirmArgs = {
  confirmationCode: string
  loggedUserId: string
}

export type ConfirmResult = Either<
  ExpiredInvalidCode | UserNotFound,
  SuccessMessage
>

export interface IConfirmUseCase {
  execute(args: ConfirmArgs): Promise<ConfirmResult>
}
