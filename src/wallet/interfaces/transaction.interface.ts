export interface Transaction {
  id: string;
  walletId: string;
  type: 'credit' | 'debit';
  amount: number;
  timestamp: Date;
  relatedWalletId?: string; // For transfers
}