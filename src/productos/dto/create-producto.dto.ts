import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  IsOptional,
  ValidateIf,
} from 'class-validator';

export class CreateProductoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ValidateIf((obj) => obj.precio !== null && obj.precio !== undefined)
  @IsNumber()
  @Min(1)
  precio: number | null;

  @ValidateIf((obj) => obj.stock !== null && obj.stock !== undefined)
  @IsNumber()
  @Min(0)
  stock: number | null;
}
