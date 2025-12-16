export interface Transaction {
  type: 'credit' | 'debit' | 'transfer_in' | 'transfer_out';
  amount: number;
  timestamp: Date;
  relatedWalletId?: string; // For transfers
}

export interface Wallet {
  id: string;
  currency: string;
  balance: number;
  transactions: Transaction[];
}
