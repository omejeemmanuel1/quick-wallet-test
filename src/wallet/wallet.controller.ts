import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { WalletService } from './wallet.service';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { FundWalletDto } from './dto/fund-wallet.dto';
import { TransferFundsDto } from './dto/transfer-funds.dto';
import type { Wallet } from './interfaces/wallet.interface';

@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Post()
  create(@Body() createWalletDto: CreateWalletDto) {
    return this.walletService.create(createWalletDto);
  }

  @Get()
  findAll(): Wallet[] {
    return this.walletService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Wallet {
    const wallet = this.walletService.findOne(id);
    if (!wallet) {
      throw new HttpException('Wallet not found', HttpStatus.NOT_FOUND);
    }
    return wallet;
  }

  @Post('fund')
  fundWallet(@Body() fundWalletDto: FundWalletDto) {
    try {
      const { message, wallet } = this.walletService.fundWallet(
        fundWalletDto.id,
        fundWalletDto.amount,
      );
      return { message, wallet };
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }
      throw new HttpException(
        'An unknown error occurred',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('transfer')
  transferFunds(@Body() transferFundsDto: TransferFundsDto) {
    try {
      const { message, senderWallet, receiverWallet } =
        this.walletService.transferFunds(
          transferFundsDto.senderId,
          transferFundsDto.receiverId,
          transferFundsDto.amount,
        );
      return { message, senderWallet, receiverWallet };
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }
      throw new HttpException(
        'An unknown error occurred',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
