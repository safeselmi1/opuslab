import { IsArray, IsInt, IsNotEmpty, IsUrl } from "class-validator"

import { IsSurveyOption } from "../../../common/survey-validator"

export class SubmitMaterialFeedbackArgs {
  @IsNotEmpty()
  @IsUrl({}, { each: true })
  feedback: Array<string>

  @IsInt()
  @IsNotEmpty()
  score: number

  @IsArray()
  @IsNotEmpty()
  @IsSurveyOption({ each: true })
  survey: Array<[string, number]>
}
