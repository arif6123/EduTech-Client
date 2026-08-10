// ==========================================
// 1. Credit Package Types (Admin & Store)
// ==========================================

// Request payload for creating a credit package (Admin Only)
export interface ICreateCreditPackagePayload {
  name: string;
  credits: number;
  price: number;
  isActive?: boolean;
}

// Single credit package entity
export interface ICreditPackageItem {
  id: string;
  name: string;
  credits: number;
  price: string | number;
  isActive: boolean;
  createdAt: string;
}

// Success response for package creation (201 Created)
export interface ICreateCreditPackageResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: ICreditPackageItem;
}

// Success response for fetching all active credit packages
export interface IGetCreditPackagesResponse {
  statusCode: number;
  success: boolean;
  message?: string;
  data: ICreditPackageItem[];
}

// ==========================================
// 2. Student Wallet & Auto-Daily Bonus Types
// ==========================================

export interface IDailyRewardInfo {
  awarded: boolean;
  credits: number;
  title?: string;
  message?: string;
}

export interface IStudentWalletData {
  id: string;
  balance: number;
  reservedBalance: number;
  totalBalance: number;
  lastDailyClaimAt?: string | null;
  dailyReward?: IDailyRewardInfo;
}

export interface IGetMyWalletResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IStudentWalletData;
}

// ==========================================
// 3. Transaction Ledger History Types
// ==========================================

export interface IGetCreditTransactionsArgs {
  type?: "ALL" | "PURCHASE" | "USAGE" | "REFUND" | "BONUS" | "RESERVE" | string;
  page?: number;
  limit?: number;
}

export interface ICreditTransactionHistoryItem {
  id: string;
  type: "PURCHASE" | "USAGE" | "REFUND" | "BONUS" | "RESERVE" | string;
  amount: number;
  balanceAfter: number;
  referenceId: string;
  status: string;
  createdAt: string;
}

export interface ICreditTransactionsMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface IGetCreditTransactionsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta?: ICreditTransactionsMeta;
  data: ICreditTransactionHistoryItem[];
}

// ==========================================
// 4. Credit Purchase & Stripe PaymentIntent
// ==========================================

export interface ICreatePurchaseIntentPayload {
  packageId: string;
}

export interface ICreatePurchaseIntentData {
  clientSecret: string;
  purchaseId: string;
  credits: number;
  amount: string | number;
}

export interface ICreatePurchaseIntentResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: ICreatePurchaseIntentData;
}

export interface IConfirmCreditPurchasePayload {
  paymentIntentId: string;
}

export interface IConfirmCreditPurchaseData {
  success: boolean;
  credited: number;
  newBalance: number;
}

export interface IConfirmCreditPurchaseResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IConfirmCreditPurchaseData;
}
