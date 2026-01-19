
export interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  category: 'Food' | 'Shopping' | 'Travel' | 'Entertainment' | 'Bills' | 'Income' | 'Transfer' | 'Deposit';
  date: string;
  status: 'Completed' | 'Pending';
}

export interface CardDetails {
  cardHolder: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  type: 'Visa' | 'Mastercard';
  status: 'Active' | 'Blocked';
  balance: number;
  limit: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface TransferEntity {
  id: string;
  name: string;
  type: 'Bank' | 'E-Wallet' | 'Crypto';
}

export interface SecurityLog {
  id: string;
  event: string;
  device: string;
  location: string;
  timestamp: string;
  status: 'Authorized' | 'Alert';
}
