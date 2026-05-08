import { IsBoolean, IsInt, IsNotEmpty, IsOptional } from "class-validator"

export class CompleteChoiceQuestionArgs {
  @IsInt()
  @IsNotEmpty()
  passedTime: number

  @IsBoolean()
  @IsNotEmpty()
  skipped: boolean

  @IsInt({ each: true })
  @IsOptional()
  studentAnswer: Array<number>
}
