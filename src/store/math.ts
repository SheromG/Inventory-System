import type { Expense, Item } from './types';

const roundMoney = (amount: number) => Math.round(amount * 100) / 100 + 0;

const sum = (amounts: number[]) => roundMoney(amounts.reduce((total, amount) => total + amount, 0));

export const canSell = (item: Item, quantity: number) =>
  Number.isInteger(quantity) && quantity > 0 && quantity <= item.quantity;

export const recordSale = (item: Item, quantity: number): Item =>
{
  if (!canSell(item, quantity))
  {
    return item;
  }

  return {
    ...item,
    quantity: item.quantity - quantity,
    sold: item.sold + quantity,
    revenue: roundMoney(item.revenue + quantity * item.price),
    costOfSold: roundMoney(item.costOfSold + quantity * item.cost),
  };
};

export const getStockLevel = ({ quantity, sold }: Item) => quantity === 0 ? 0 : quantity / (quantity + sold);

export const getBestSellers = (items: Item[]) =>
  items.filter((item) => item.sold > 0).sort((a, b) => b.sold - a.sold);

export const getTotals = (items: Item[], expenses: Expense[]) =>
{
  const revenue = sum(items.map((item) => item.revenue));
  const costOfSold = sum(items.map((item) => item.costOfSold));
  const spent = sum(expenses.map((expense) => expense.amount));
  const grossIncome = roundMoney(revenue - costOfSold);

  return {
    units: items.reduce((total, item) => total + item.quantity, 0),
    stockValue: sum(items.map((item) => item.quantity * item.cost)),
    revenue,
    costOfSold,
    grossIncome,
    expenses: spent,
    netIncome: roundMoney(grossIncome - spent),
  };
};
