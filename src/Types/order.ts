export interface OrderProduct {
  _id: string;
  imageCover: string;
  title: string;
}

export interface CartItem {
  _id: string;
  product: OrderProduct;
  count: number;
  price: number;
}

export interface OrderUser {
  _id: string;
  name: string;
  email: string;
}

export interface Order {
  _id: string;
  user: OrderUser;
  cartItems: CartItem[];
  totalOrderPrice: number;
}

export interface OrdersResponse {
  data: Order[];
}
