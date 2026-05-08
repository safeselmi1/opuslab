import { IsIn, IsOptional } from "class-validator"

import { Role } from "../../../utils/constants"

export class ListUsersQuery {
  @IsIn(
    [
      "admin",
      "content_creator",
      "instructor",
      "student",
      "sales",
      "event_manager",
    ],
    {
      message:
        "role must be either admin, content_creator, instructor, student, sales or event_manager",
    },
  )
  @IsOptional()
  role?: Role
}
