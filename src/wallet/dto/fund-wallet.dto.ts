import { IsNumber, IsPositive, IsString } from 'class-validator';

export class FundWalletDto {
  @IsString()
  readonly id: string;

  @IsNumber()
  @IsPositive()
  readonly amount: number;
}