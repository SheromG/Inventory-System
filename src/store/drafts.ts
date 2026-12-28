import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ItemDraft = {
  id: string | null;
  name: string;
  category: string;
  cost: string;
  price: string;
  quantity: string;
};

type Drafts = {
  item: ItemDraft | null;
  sale: { id: string; quantity: string } | null;
  expense: { name: string; amount: string };
  search: string;
};

export const EMPTY_ITEM: ItemDraft = { id: null, name: '', category: '', cost: '', price: '', quantity: '' };

export const EMPTY_EXPENSE = { name: '', amount: '' };

const useDrafts = create<Drafts>()(persist(
  () => ({ item: null, sale: null, expense: EMPTY_EXPENSE, search: '' }) as Drafts,
  { name: 'imbentaryo-drafts', storage: createJSONStorage(() => sessionStorage) },
));

export default useDrafts;
