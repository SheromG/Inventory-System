export type ItemDetails = {
  name: string;
  category: string;
  cost: number;
  price: number;
  quantity: number;
};

export type Item = ItemDetails & {
  id: string;
  sold: number;
  revenue: number;
  costOfSold: number;
};

export type Expense = {
  id: string;
  name: string;
  amount: number;
};
