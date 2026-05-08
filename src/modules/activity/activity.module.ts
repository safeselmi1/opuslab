import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import {
  ActivitySchema,
  ChangeVisibilityActivity,
  ChangeVisibilityActivitySchema,
  CompleteQuizActivity,
  CompleteQuizActivitySchema,
  CompleteSkillActivity,
  CompleteSkillActivitySchema,
  CompleteSuperSkillActivity,
  CompleteSuperSkillActivitySchema,
  IdleActivity,
  IdleActivitySchema,
  LoadPageActivity,
  LoadPageActivitySchema,
  LoginActivity,
  LoginActivitySchema,
  RateChallengeActivity,
  RateChallengeActivitySchema,
  RateCheckpointActivity,
  RateCheckpointActivitySchema,
  StartChallengeActivity,
  StartChallengeActivitySchema,
  StartCheckpointActivity,
  StartCheckpointActivitySchema,
  StartPathActivity,
  StartPathActivitySchema,
  StartQuizActivity,
  StartQuizActivitySchema,
  StartSkillActivity,
  StartSkillActivitySchema,
  StartSuperSkillActivity,
  StartSuperSkillActivitySchema,
  TakeQuestionHintActivity,
  TakeQuestionHintActivitySchema,
  UnloadPageActivity,
  UnloadPageActivitySchema,
  UploadChallengeActivity,
  UploadChallengeActivitySchema,
  UploadCheckpointActivity,
  UploadCheckpointActivitySchema,
  ValidateQuestionActivity,
  ValidateQuestionActivitySchema,
} from "../../../database/mongo/models/activity"
import { Models, Repos } from "../../utils/constants"
import { ActivityRepo } from "./activity.repo"

const activityModel = MongooseModule.forFeature([
  {
    discriminators: [
      {
        name: LoginActivity.name,
        schema: LoginActivitySchema,
      },
      {
        name: ChangeVisibilityActivity.name,
        schema: ChangeVisibilityActivitySchema,
      },
      {
        name: IdleActivity.name,
        schema: IdleActivitySchema,
      },
      {
        name: LoadPageActivity.name,
        schema: LoadPageActivitySchema,
      },
      {
        name: UnloadPageActivity.name,
        schema: UnloadPageActivitySchema,
      },
      {
        name: CompleteQuizActivity.name,
        schema: CompleteQuizActivitySchema,
      },
      {
        name: CompleteSkillActivity.name,
        schema: CompleteSkillActivitySchema,
      },
      {
        name: CompleteSuperSkillActivity.name,
        schema: CompleteSuperSkillActivitySchema,
      },
      {
        name: RateChallengeActivity.name,
        schema: RateChallengeActivitySchema,
      },
      {
        name: RateCheckpointActivity.name,
        schema: RateCheckpointActivitySchema,
      },
      {
        name: StartChallengeActivity.name,
        schema: StartChallengeActivitySchema,
      },
      {
        name: StartCheckpointActivity.name,
        schema: StartCheckpointActivitySchema,
      },
      {
        name: StartPathActivity.name,
        schema: StartPathActivitySchema,
      },
      {
        name: StartQuizActivity.name,
        schema: StartQuizActivitySchema,
      },
      {
        name: StartSkillActivity.name,
        schema: StartSkillActivitySchema,
      },
      {
        name: StartSuperSkillActivity.name,
        schema: StartSuperSkillActivitySchema,
      },
      {
        name: TakeQuestionHintActivity.name,
        schema: TakeQuestionHintActivitySchema,
      },
      {
        name: UploadChallengeActivity.name,
        schema: UploadChallengeActivitySchema,
      },
      {
        name: UploadCheckpointActivity.name,
        schema: UploadCheckpointActivitySchema,
      },
      {
        name: ValidateQuestionActivity.name,
        schema: ValidateQuestionActivitySchema,
      },
    ],
    name: Models.activities,
    schema: ActivitySchema,
  },
])

@Module({
  exports: [
    {
      provide: Repos.activity,
      useClass: ActivityRepo,
    },
  ],
  imports: [activityModel],
  providers: [
    {
      provide: Repos.activity,
      useClass: ActivityRepo,
    },
  ],
})
export class ActivityModule {}
