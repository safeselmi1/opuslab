import { Types } from "mongoose"

import { InstructorAffectModel } from "../models/instructor-affect"

export async function seedInstructorAffects() {
  await InstructorAffectModel.create([
    {
      instructor: new Types.ObjectId("5b9f4f6c9f5c9f6c9f5c9f5f"),
      path: new Types.ObjectId("6630d574b8d6a1e5a8c7f20a"),
    },
  ])
}
