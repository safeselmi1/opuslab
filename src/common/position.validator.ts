import { IsNotEmpty, IsNumber } from "class-validator"

export class PositionValidator {
  @IsNotEmpty()
  @IsNumber()
  x: number

  @IsNotEmpty()
  @IsNumber()
  y: number
}
