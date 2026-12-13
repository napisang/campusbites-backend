
import {
  IsString,
  IsNotEmpty,
  IsIn,
  MaxLength,
} from 'class-validator';

export class CreateVendorDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsIn(['Makanan Berat', 'Jajanan', 'Minuman', 'Dessert'])
  category: string;

  @IsString()
  @IsNotEmpty()
  location: string;

  @IsString()
  price: string;

  @IsString()
  delivery: string;

  @IsString()
  whatsapp: string;

  @IsString()
  @MaxLength(500)
  description: string;

  @IsString()
  image: string;
}
