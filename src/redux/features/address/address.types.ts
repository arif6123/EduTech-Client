export interface IUserAddress {
  id: string;
  userId: string;
  title?: string;
  recipientName?: string;
  phone: string;
  address: string;
  city?: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateAddressPayload {
  title?: string;
  recipientName?: string;
  phone: string;
  address: string;
  city?: string;
  isDefault?: boolean;
}

export interface IUpdateAddressPayload extends Partial<ICreateAddressPayload> {
  id: string;
}

