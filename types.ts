export interface OrderFormData {
  fullName: string;
  phoneNumber: string;
  address: string;
  quantity: number;
}

export enum QuantityOption {
  ONE = 1,
  TWO = 2,
  THREE = 3
}