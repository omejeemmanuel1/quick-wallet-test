import { Test, TestingModule } from '@nestjs/testing';
import { WalletController } from './wallet.controller';
import { WalletService } from './wallet.service';
import { HttpException, HttpStatus } from '@nestjs/common';
import { Wallet } from './interfaces/wallet.interface';

describe('WalletController', () => {
  let controller: WalletController;
  let service: WalletService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WalletController],
      providers: [
        {
          provide: WalletService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            fundWallet: jest.fn(),
            transferFunds: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<WalletController>(WalletController);
    service = module.get<WalletService>(WalletService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a wallet', () => {
    const createWalletDto = { id: '1', currency: 'USD', balance: 0 };
    const newWallet = {
      id: '1',
      currency: 'USD',
      balance: 0,
      transactions: [],
    };
    const expectedResult = {
      message: 'Wallet created successfully',
      wallet: newWallet,
    };
    jest.spyOn(service, 'create').mockReturnValue(expectedResult);
    expect(controller.create(createWalletDto)).toEqual(expectedResult);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(service.create).toHaveBeenCalledWith(createWalletDto);
  });

  it('should find all wallets', () => {
    const wallets: Wallet[] = [
      { id: '1', currency: 'USD', balance: 100, transactions: [] },
    ];
    jest.spyOn(service, 'findAll').mockReturnValue(wallets);
    expect(controller.findAll()).toEqual(wallets);
  });

  it('should find one wallet', () => {
    const wallet: Wallet = {
      id: '1',
      currency: 'USD',
      balance: 100,
      transactions: [],
    };
    jest.spyOn(service, 'findOne').mockReturnValue(wallet);
    expect(controller.findOne('1')).toEqual(wallet);
  });

  it('should throw HttpException if wallet not found', () => {
    jest.spyOn(service, 'findOne').mockReturnValue(undefined);
    expect(() => controller.findOne('nonexistent')).toThrow(
      new HttpException('Wallet not found', HttpStatus.NOT_FOUND),
    );
  });

  it('should fund a wallet', () => {
    const fundWalletDto = { id: '1', amount: 50 };
    const wallet: Wallet = {
      id: '1',
      currency: 'USD',
      balance: 150,
      transactions: [],
    };
    const expectedResult = { message: 'Wallet funded successfully', wallet };
    jest.spyOn(service, 'fundWallet').mockReturnValue(expectedResult);
    expect(controller.fundWallet(fundWalletDto)).toEqual(expectedResult);
  });

  it('should transfer funds', () => {
    const transferFundsDto = { senderId: '1', receiverId: '2', amount: 30 };
    const senderWallet = {
      id: '1',
      currency: 'USD',
      balance: 70,
      transactions: [],
    };
    const receiverWallet = {
      id: '2',
      currency: 'USD',
      balance: 30,
      transactions: [],
    };
    const expectedResult = {
      message: 'Funds transferred successfully',
      senderWallet,
      receiverWallet,
    };
    jest.spyOn(service, 'transferFunds').mockReturnValue(expectedResult);
    expect(controller.transferFunds(transferFundsDto)).toEqual(expectedResult);
  });
});
