export type CreditTransactionType =
  | "PURCHASE"
  | "USAGE"
  | "REFUND"
  | "BONUS"
  | "ADJUSTMENT"
  | "RESERVE"
  | "RELEASE";

export type CreditPurchaseStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "CANCELLED"
  | "REFUNDED";

export interface ICreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  isActive: boolean;
  createdAt?: string;
  badge?: string | null;
  features?: string[];
  popular?: boolean;
}

export interface ICreditWallet {
  id: string;
  studentId: string;
  balance: number;
  reservedBalance: number;
  updatedAt: string;
  studentName?: string;
  email?: string;
}

export interface ICreditTransaction {
  id: string;
  walletId: string;
  studentName?: string;
  type: CreditTransactionType;
  amount: number;
  balanceAfter: number;
  referenceId?: string | null;
  idempotencyKey?: string;
  status?: string;
  createdAt: string;
}

export interface ICreditPurchase {
  id: string;
  studentId: string;
  studentName?: string;
  packageId: string;
  packageName?: string;
  credits: number;
  amount: number;
  currency: string;
  paymentProvider: string;
  paymentReference?: string | null;
  status: CreditPurchaseStatus;
  createdAt: string;
  paidAt?: string | null;
  transactionId?: string | null;
}

