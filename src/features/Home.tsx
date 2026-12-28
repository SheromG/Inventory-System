'use client';

import Link from 'next/link';
import AddItemButton from '../components/AddItemButton';
import formatMoney from '../components/money';
import useInventory from '../store/inventory';
import { getStockLevel, getTotals } from '../store/math';
import useReady from '../store/useReady';
import Shelf from './Shelf';

const SHELF_SIZE = 12;

const Home = () =>
{
  const isReady = useReady();
  const { items, expenses } = useInventory();
  const totals = getTotals(items, expenses);
  const lowestFirst = [...items].sort((a, b) => getStockLevel(a) - getStockLevel(b)).slice(0, SHELF_SIZE);
  const hasItems = isReady && items.length > 0;

  const facts = [
    { name: 'In stock', value: totals.units.toLocaleString('en-PH') },
    { name: 'Stock cost', value: formatMoney(totals.stockValue) },
    { name: 'Net income', value: formatMoney(totals.netIncome) },
  ];

  return (
    <>
      <h1 className='title title-home'>
        <span className='text-secondary dark:text-primary'>Imbent</span>aryo<br />ni <span className='text-secondary dark:text-primary'>She</span>rom
      </h1>
      <div className='mt-8 mb-12 flex min-h-16 flex-wrap items-center gap-x-10 gap-y-6 text-lg'>
        <AddItemButton />
        {hasItems
          ? (
            <dl className='flex flex-wrap gap-x-8 gap-y-3 tabular-nums'>
              {facts.map(({ name, value }) => (
                <div key={name}>
                  <dt className='text-base text-muted'>{name}</dt>
                  <dd className='font-semibold'>{value}</dd>
                </div>
              ))}
            </dl>
          )
          : <p className='text-muted'>Stock, sales and expenses, saved in this browser.</p>}
      </div>
      <section aria-label='Stock levels' className='min-h-72'>
        {hasItems && (
          <div className='mb-5 flex flex-wrap justify-between gap-x-6 gap-y-1'>
            <p className='text-muted'>Lowest stock first. Pick a bin to sell.</p>
            <Link href='/inventory' className='font-semibold underline underline-offset-4'>All items</Link>
          </div>
        )}
        {isReady && <Shelf items={lowestFirst} />}
      </section>
    </>
  );
};

export default Home;
