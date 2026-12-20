export interface OrderProduct {
  _id: string;
  id?: string;
  title: string;
  imageCover: string;
  ratingsAverage?: number;
  ratingsQuantity?: number;
  category?: { name: string };
  brand?: { name: string };
}

export interface OrderCartItem {
  _id: string;
  count: number;
  price: number;
  product: OrderProduct;
}

export interface ShippingAddress {
  details: string;
  city: string;
  postalCode: string;
  phone: string;
}

export interface OrderItem {
  _id: string;
  id: number;
  createdAt: string;
  updatedAt: string;
  shippingAddress: ShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card" | string;
  isPaid: boolean;
  isDelivered: boolean;
  cartItems: OrderCartItem[];
}
