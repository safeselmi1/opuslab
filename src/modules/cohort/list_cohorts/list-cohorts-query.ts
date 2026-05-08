import {
  IsDateString,
  IsIn,
  IsMongoId,
  IsOptional,
  IsString,
} from "class-validator"

export class ListCohortsQuery {
  @IsDateString()
  @IsOptional()
  endDate?: Date

  @IsMongoId()
  @IsOptional()
  instructorId?: string

  @IsMongoId()
  @IsOptional()
  pathId?: string

  @IsOptional()
  @IsString()
  query?: string

  @IsDateString()
  @IsOptional()
  startDate?: Date

  @IsIn(["incoming", "ongoing", "finished"])
  @IsOptional()
  status?: "finished" | "incoming" | "ongoing"

  @IsMongoId()
  @IsOptional()
  studentId?: string
}
