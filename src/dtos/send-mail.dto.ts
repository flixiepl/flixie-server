import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SendMailDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(300)
  description: string;
}
