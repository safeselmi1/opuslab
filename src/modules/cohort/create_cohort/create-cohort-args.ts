import {
  IsArray,
  IsDateString,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
} from "class-validator"

export class CreateCohortArgs {
  @IsNotEmpty()
  @IsString()
  name: string

  @IsMongoId()
  @IsNotEmpty()
  pathId: string

  @IsDateString()
  @IsNotEmpty()
  startDate: Date
}
