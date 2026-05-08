import { IsIn, IsMongoId, IsOptional } from "class-validator"

export class ListAffectedCohortMaterialsSubmissionsQuery {
  @IsMongoId()
  @IsOptional()
  materialId?: string

  @IsIn(["pending", "submitted"])
  @IsOptional()
  status?: "pending" | "submitted"

  @IsMongoId()
  @IsOptional()
  studentId?: string
}
