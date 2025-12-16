import { IsNumber, IsPositive, IsString } from 'class-validator';

export class TransferFundsDto {
  @IsString()
  readonly senderId: string;

  @IsString()
  readonly receiverId: string;

  @IsNumber()
  @IsPositive()
  readonly amount: number;
}