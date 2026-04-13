// model UserType
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  balance: number;
  itemsPurchased: Product[];
  cart?: CartItem[]; 
  avatarUrl?: string;
  paymentInfo?: PaymentInfo;
}

// Molde Cartão
export interface PaymentInfo {
  cardNumber: string; // Ex: "**** **** **** 1234"
  cardName: string;
  expiry: string;
}

// model UserType produto
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  imageUrl?: string;
}

// Carrinho de compras
export interface CartItem extends Product {
  quantity: number;
}

