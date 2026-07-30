export type PaymentMethod = "ONLINE" | "COD" | "HYBRID";
export type PaymentStatus = "pending" | "partially_paid" | "completed" | "failed";
export type DeliveryStatus = "PENDING" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURNED";

export interface INewAddressInput {
  title?: string;
  recipientName?: string;
  phone: string;
  address: string;
  city?: string;
  saveToAddressBook?: boolean;
}

export interface ICheckoutPayload {
  paymentMethod: PaymentMethod;
  addressId?: string;
  newAddress?: INewAddressInput;
  phone?: string;
  shippingAddress?: string;
}

export interface IOrderFilterQuery {
  type?: "hardcopy" | "softcopy";
  deliveryStatus?: DeliveryStatus;
  paymentStatus?: PaymentStatus;
  page?: number | string;
  limit?: number | string;
}

export interface IBookOrderItem {
  id: string;
  orderId: string;
  bookId: string;
  copyType: "Hardcopy" | "Softcopy" | string;
  price: number;
  quantity: number;
  book?: {
    id?: string;
    title: string;
    image?: string;
    author?: string;
  };
}

export interface IBookOrder {
  id: string;
  userId: string;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  deliveryStatus: DeliveryStatus;
  phone?: string | null;
  shippingAddress?: string | null;
  courierPartner?: string | null;
  trackingCode?: string | null;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
    phone?: string;
  };
  items: IBookOrderItem[];
}

