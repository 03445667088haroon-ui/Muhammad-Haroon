
import { Transaction, CardDetails, TransferEntity, SecurityLog } from './types';

export const MOCK_CARD: CardDetails = {
  cardHolder: "ALEXANDER RIVERA",
  cardNumber: "4532 8892 1022 4578",
  expiryDate: "09/27",
  cvv: "342",
  type: 'Visa',
  status: 'Active',
  balance: 12450.75,
  limit: 25000.00,
};

export const PAKISTAN_BANKS: TransferEntity[] = [
  { id: 'hbl', name: 'Habib Bank Limited (HBL)', type: 'Bank' },
  { id: 'ubl', name: 'United Bank Limited (UBL)', type: 'Bank' },
  { id: 'meezan', name: 'Meezan Bank', type: 'Bank' },
  { id: 'alfalah', name: 'Bank Alfalah', type: 'Bank' },
  { id: 'mcb', name: 'MCB Bank', type: 'Bank' },
];

export const PAKISTAN_WALLETS: TransferEntity[] = [
  { id: 'jazzcash', name: 'JazzCash', type: 'E-Wallet' },
  { id: 'easypaisa', name: 'EasyPaisa', type: 'E-Wallet' },
  { id: 'sadapay', name: 'SadaPay', type: 'E-Wallet' },
  { id: 'nayapay', name: 'NayaPay', type: 'E-Wallet' },
];

export const CRYPTO_ASSETS: TransferEntity[] = [
  { id: 'btc', name: 'Bitcoin (BTC)', type: 'Crypto' },
  { id: 'eth', name: 'Ethereum (ETH)', type: 'Crypto' },
  { id: 'usdt', name: 'Tether (USDT)', type: 'Crypto' },
  { id: 'bnb', name: 'Binance Coin (BNB)', type: 'Crypto' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', merchant: 'Apple Store', amount: -1299.00, category: 'Shopping', date: '2023-11-20', status: 'Completed' },
  { id: '2', merchant: 'Whole Foods', amount: -84.20, category: 'Food', date: '2023-11-19', status: 'Completed' },
  { id: '3', merchant: 'Salary Deposit', amount: 4500.00, category: 'Income', date: '2023-11-18', status: 'Completed' },
  { id: '4', merchant: 'Netflix Subscription', amount: -15.99, category: 'Bills', date: '2023-11-17', status: 'Completed' },
  { id: '5', merchant: 'Delta Air Lines', amount: -450.00, category: 'Travel', date: '2023-11-15', status: 'Pending' },
  { id: '6', merchant: 'Starbucks', amount: -6.50, category: 'Food', date: '2023-11-14', status: 'Completed' },
];

export const MOCK_SECURITY_LOGS: SecurityLog[] = [
  { id: 'l1', event: 'Login Detected', device: 'iPhone 15 Pro', location: 'Dubai, UAE', timestamp: '2 mins ago', status: 'Authorized' },
  { id: 'l2', event: 'PIN Changed', device: 'Web App', location: 'London, UK', timestamp: '1 day ago', status: 'Authorized' },
  { id: 'l3', event: 'Transfer Attempt', device: 'Android Emulator', location: 'Unknown', timestamp: '3 days ago', status: 'Alert' },
  { id: 'l4', event: 'Session Refresh', device: 'MacBook Pro', location: 'London, UK', timestamp: '4 days ago', status: 'Authorized' },
];
