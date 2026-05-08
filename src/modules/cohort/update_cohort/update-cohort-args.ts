import {
  IsArray,
  IsDateString,
  IsMongoId,
  IsOptional,
  IsString,
} from "class-validator"

export class UpdateCohortArgs {
  @IsOptional()
  @IsString()
  name?: string

  @IsMongoId()
  @IsOptional()
  pathId?: string

  @IsDateString()
  @IsOptional()
  startDate?: Date
}
