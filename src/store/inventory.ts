import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { recordSale } from './math';
import type { Expense, Item, ItemDetails } from './types';

const STORAGE_KEY = 'imbentaryo';

type Inventory = {
  items: Item[];
  expenses: Expense[];
  saveItem: (id: string | null, details: ItemDetails) => void;
  deleteItem: (id: string) => void;
  sellItem: (id: string, quantity: number) => void;
  addExpense: (name: string, amount: number) => void;
  deleteExpense: (id: string) => void;
};

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const useInventory = create<Inventory>()(persist(
  (set) => ({
    items: [],
    expenses: [],
    saveItem: (id, details) => set(({ items }) => ({
      items: items.some((item) => item.id === id)
        ? items.map((item) => item.id === id ? { ...item, ...details } : item)
        : [...items, { ...details, id: createId(), sold: 0, revenue: 0, costOfSold: 0 }],
    })),
    deleteItem: (id) => set(({ items }) => ({ items: items.filter((item) => item.id !== id) })),
    sellItem: (id, quantity) => set(({ items }) => ({
      items: items.map((item) => item.id === id ? recordSale(item, quantity) : item),
    })),
    addExpense: (name, amount) => set(({ expenses }) => ({
      expenses: [...expenses, { id: createId(), name, amount }],
    })),
    deleteExpense: (id) => set(({ expenses }) => ({
      expenses: expenses.filter((expense) => expense.id !== id),
    })),
  }),
  { name: STORAGE_KEY },
));

if (typeof window !== 'undefined')
{
  window.addEventListener('storage', ({ key }) =>
  {
    if (key === STORAGE_KEY)
    {
      void useInventory.persist.rehydrate();
    }
  });
}

export default useInventory;
