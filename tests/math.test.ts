import assert from 'node:assert/strict';
import test from 'node:test';
import { getBestSellers, getStockLevel, getTotals, recordSale } from '../src/store/math.ts';
import type { Item } from '../src/store/types.ts';

const item: Item = {
  id: '1', name: 'Mug', category: 'Kitchen', cost: 60.1, price: 100.2, quantity: 10, sold: 0, revenue: 0, costOfSold: 0,
};

test('a sale moves stock and records its money', () =>
{
  assert.deepEqual(recordSale(item, 3), { ...item, quantity: 7, sold: 3, revenue: 300.6, costOfSold: 180.3 });
});

test('a sale outside the stock changes nothing', () =>
{
  for (const quantity of [11, 0, -2, 1.5, NaN])
  {
    assert.equal(recordSale(item, quantity), item);
  }
});

test('a later price change keeps past revenue', () =>
{
  const repriced = { ...recordSale(item, 1), price: 200 };

  assert.equal(recordSale(repriced, 1).revenue, 300.2);
});

test('income counts only the cost of items sold', () =>
{
  const totals = getTotals([recordSale(item, 5)], [{ id: 'a', name: 'Rent', amount: 250.5 }]);

  assert.deepEqual(totals, {
    units: 5, stockValue: 300.5, revenue: 501, costOfSold: 300.5, grossIncome: 200.5, expenses: 250.5, netIncome: -50,
  });
});

test('best sellers skip unsold items and sort by quantity sold', () =>
{
  const sellers = getBestSellers([item, recordSale(item, 2), recordSale(item, 6)]);

  assert.deepEqual(sellers.map(({ sold }) => sold), [6, 2]);
});

test('stock level is the share that is left', () =>
{
  assert.equal(getStockLevel(recordSale(item, 4)), 0.6);
  assert.equal(getStockLevel(recordSale(item, 10)), 0);
});
