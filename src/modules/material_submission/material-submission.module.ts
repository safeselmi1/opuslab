import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { MaterialSubmissionSchema } from "../../../database/mongo/models/material-submission"
import { Mappers, Models, Repos } from "../../utils/constants"
import { MaterialSubmissionMapper } from "./material-submission.mapper"
import { MaterialSubmissionRepo } from "./material-submission.repo"

const materialSubmissionModel = MongooseModule.forFeature([
  { name: Models.materialSubmissions, schema: MaterialSubmissionSchema },
])

@Module({
  exports: [
    { provide: Repos.materialSubmission, useClass: MaterialSubmissionRepo },
    { provide: Mappers.materialSubmission, useClass: MaterialSubmissionMapper },
  ],
  imports: [materialSubmissionModel],
  providers: [
    { provide: Repos.materialSubmission, useClass: MaterialSubmissionRepo },
    { provide: Mappers.materialSubmission, useClass: MaterialSubmissionMapper },
  ],
})
export class MaterialSubmissionModule {}
