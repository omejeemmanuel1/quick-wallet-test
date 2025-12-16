import { Test, TestingModule } from '@nestjs/testing';
import { WalletService } from './wallet.service';
import { Wallet } from './interfaces/wallet.interface';

describe('WalletService', () => {
  let service: WalletService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WalletService],
    }).compile();

    service = module.get<WalletService>(WalletService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a wallet', () => {
    const wallet: Wallet = { id: '1', currency: 'USD', balance: 0, transactions: [] };
    service.create(wallet);
    expect(service.findOne('1')).toEqual(wallet);
  });

  it('should find a wallet by id', () => {
    const wallet: Wallet = { id: '2', currency: 'USD', balance: 100, transactions: [] };
    service.create(wallet);
    expect(service.findOne('2')).toEqual(wallet);
  });

  it('should fund a wallet', () => {
    const wallet: Wallet = { id: '3', currency: 'USD', balance: 0, transactions: [] };
    service.create(wallet);
    service.fundWallet('3', 50);
    expect(service.findOne('3')?.balance).toBe(50);
  });

  it('should throw an error if wallet not found when funding', () => {
    expect(() => service.fundWallet('nonexistent', 50)).toThrow(
      'Wallet not found',
    );
  });

  it('should transfer funds between wallets', () => {
    const senderWallet: Wallet = { id: '4', currency: 'USD', balance: 100, transactions: [] };
    const receiverWallet: Wallet = { id: '5', currency: 'USD', balance: 0, transactions: [] };
    service.create(senderWallet);
    service.create(receiverWallet);

    service.transferFunds('4', '5', 30);

    expect(service.findOne('4')?.balance).toBe(70);
    expect(service.findOne('5')?.balance).toBe(30);
    expect(service.findOne('4')?.transactions.length).toBe(1);
    expect(service.findOne('5')?.transactions.length).toBe(1);
  });

  it('should throw an error if sender wallet not found during transfer', () => {
    const receiverWallet: Wallet = { id: '6', currency: 'USD', balance: 0, transactions: [] };
    service.create(receiverWallet);
    expect(() => service.transferFunds('nonexistent', '6', 10)).toThrow(
      'Sender wallet not found',
    );
  });

  it('should throw an error if receiver wallet not found during transfer', () => {
    const senderWallet: Wallet = { id: '7', currency: 'USD', balance: 100, transactions: [] };
    service.create(senderWallet);
    expect(() => service.transferFunds('7', 'nonexistent', 10)).toThrow(
      'Receiver wallet not found',
    );
  });

  it('should throw an error for insufficient balance during transfer', () => {
    const senderWallet: Wallet = { id: '8', currency: 'USD', balance: 20, transactions: [] };
    const receiverWallet: Wallet = { id: '9', currency: 'USD', balance: 0, transactions: [] };
    service.create(senderWallet);
    service.create(receiverWallet);
    expect(() => service.transferFunds('8', '9', 30)).toThrow(
      'Insufficient balance in sender wallet',
    );
  });

  it('should throw an error if transferring to the same wallet', () => {
    const wallet: Wallet = { id: '10', currency: 'USD', balance: 100, transactions: [] };
    service.create(wallet);
    expect(() => service.transferFunds('10', '10', 10)).toThrow(
      'Cannot transfer to the same wallet',
    );
  });


});
