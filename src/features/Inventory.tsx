'use client';

import type { CSSProperties } from 'react';
import AddItemButton from '../components/AddItemButton';
import formatMoney from '../components/money';
import useDrafts from '../store/drafts';
import useInventory from '../store/inventory';
import { getStockLevel } from '../store/math';
import type { Item } from '../store/types';
import useReady from '../store/useReady';

const COLUMNS = 'grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-x-5 gap-y-4 px-5 lg:grid-cols-[2.25rem_minmax(0,2fr)_repeat(4,minmax(0,1fr))_9rem]';

const getDetails = ({ quantity, sold, cost, price }: Item) => [
  { name: 'In stock', value: quantity === 0 ? 'Sold out' : quantity.toLocaleString('en-PH') },
  { name: 'Sold', value: sold.toLocaleString('en-PH') },
  { name: 'Cost', value: formatMoney(cost) },
  { name: 'Price', value: formatMoney(price) },
];

const editItem = ({ id, name, category, cost, price, quantity }: Item) => useDrafts.setState({
  item: { id, name, category, cost: String(cost), price: String(price), quantity: String(quantity) },
});

const Inventory = () =>
{
  const isReady = useReady();
  const items = useInventory((state) => state.items);
  const search = useDrafts((state) => state.search);
  const query = search.trim().toLowerCase();
  const found = items.filter(({ name, category }) => `${name} ${category}`.toLowerCase().includes(query));

  return (
    <>
      <h1 className='title'>Inventory</h1>
      <div className='mt-8 mb-10 flex flex-wrap gap-4'>
        <input
          type='search'
          aria-label='Search by name or category'
          placeholder='Search by name or category'
          value={isReady ? search : ''}
          onChange={(event) => useDrafts.setState({ search: event.target.value })}
          className='input input-lg w-full border-secondary sm:max-w-md'
        />
        <AddItemButton />
      </div>
      <div className='min-h-72'>
        {isReady && found.length === 0 && (
          <p className='text-xl text-muted'>
            {items.length === 0 ? 'No items yet.' : `No items match “${search.trim()}”.`}
          </p>
        )}
        {isReady && found.length > 0 && (
          <div className='rounded-box border border-base-300 bg-base-200'>
            <div aria-hidden='true' className={`${COLUMNS} py-3 text-muted max-lg:hidden`}>
              <span className='col-span-2'>Item</span>
              <span className='text-right'>In stock</span>
              <span className='text-right'>Sold</span>
              <span className='text-right'>Cost</span>
              <span className='text-right'>Price</span>
            </div>
            <ul>
              {found.map((item) => (
                <li key={item.id} className={`${COLUMNS} border-t border-base-300 py-4 max-lg:first:border-t-0`}>
                  <div className={`bin-small ${item.quantity === 0 ? 'bin-empty' : ''}`}>
                    <span className='bin-stock' style={{ '--level': getStockLevel(item) } as CSSProperties} />
                  </div>
                  <div>
                    <h2 className='text-lg leading-tight font-bold wrap-anywhere'>{item.name}</h2>
                    <p className='text-muted wrap-anywhere'>{item.category}</p>
                  </div>
                  <dl className='col-span-2 grid grid-cols-2 gap-x-6 gap-y-1 tabular-nums lg:contents'>
                    {getDetails(item).map(({ name, value }) => (
                      <div key={name} className='flex flex-wrap justify-between gap-x-2 lg:block lg:text-right'>
                        <dt className='text-muted lg:sr-only'>{name}</dt>
                        <dd className='font-semibold wrap-anywhere'>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className='flex justify-end gap-2 max-lg:col-span-2'>
                    <button
                      type='button'
                      aria-label={`Sell ${item.name}`}
                      disabled={item.quantity === 0}
                      onClick={() => useDrafts.setState({ sale: { id: item.id, quantity: '1' } })}
                      className='btn btn-primary max-lg:flex-1'
                    >
                      Sell
                    </button>
                    <button
                      type='button'
                      aria-label={`Edit ${item.name}`}
                      onClick={() => editItem(item)}
                      className='btn btn-ghost max-lg:flex-1'
                    >
                      Edit
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default Inventory;
