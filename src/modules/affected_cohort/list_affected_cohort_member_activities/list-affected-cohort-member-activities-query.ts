import { IsDateString, IsInt, IsOptional, IsString } from "class-validator"

export class ListAffectedCohortMemberActivitiesQuery {
  @IsDateString()
  @IsOptional()
  endDate?: Date

  @IsInt()
  @IsOptional()
  limit?: number

  @IsInt()
  @IsOptional()
  page?: number

  @IsOptional()
  @IsString()
  query?: string

  @IsDateString()
  @IsOptional()
  startDate?: Date
}
