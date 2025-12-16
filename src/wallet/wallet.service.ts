import { Injectable } from '@nestjs/common';
import { Wallet } from './interfaces/wallet.interface';
import { CreateWalletDto } from './dto/create-wallet.dto';

@Injectable()
export class WalletService {
  private readonly wallets: Wallet[] = [];

  create(createWalletDto: CreateWalletDto): {
    message: string;
    wallet: Wallet;
  } {
    const newWallet: Wallet = {
      id: createWalletDto.id,
      currency: createWalletDto.currency,
      balance: createWalletDto.balance,
      transactions: [],
    };
    this.wallets.push(newWallet);
    return { message: 'Wallet created successfully', wallet: newWallet };
  }

  findAll(): Wallet[] {
    return this.wallets;
  }

  findOne(id: string): Wallet | undefined {
    return this.wallets.find((wallet) => wallet.id === id);
  }

  fundWallet(id: string, amount: number): { message: string; wallet: Wallet } {
    const wallet = this.findOne(id);
    if (!wallet) {
      throw new Error('Wallet not found');
    }
    wallet.balance += amount;
    wallet.transactions.push({
      type: 'credit',
      amount,
      timestamp: new Date(),
    });
    return { message: 'Wallet funded successfully', wallet };
  }

  transferFunds(
    senderId: string,
    receiverId: string,
    amount: number,
  ): { message: string; senderWallet: Wallet; receiverWallet: Wallet } {
    const senderWallet = this.findOne(senderId);
    const receiverWallet = this.findOne(receiverId);

    if (!senderWallet) {
      throw new Error('Sender wallet not found');
    }
    if (!receiverWallet) {
      throw new Error('Receiver wallet not found');
    }
    if (senderWallet.balance < amount) {
      throw new Error('Insufficient balance in sender wallet');
    }
    if (senderId === receiverId) {
      throw new Error('Cannot transfer to the same wallet');
    }

    senderWallet.balance -= amount;
    receiverWallet.balance += amount;

    senderWallet.transactions.push({
      type: 'debit',
      amount,
      timestamp: new Date(),
      relatedWalletId: receiverId,
    });
    receiverWallet.transactions.push({
      type: 'credit',
      amount,
      timestamp: new Date(),
      relatedWalletId: senderId,
    });

    return {
      message: 'Funds transferred successfully',
      senderWallet,
      receiverWallet,
    };
  }
}
