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

