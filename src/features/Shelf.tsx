import type { CSSProperties } from 'react';
import useDrafts, { EMPTY_ITEM } from '../store/drafts';
import { getStockLevel } from '../store/math';
import type { Item } from '../store/types';

const EMPTY_BINS = ['one', 'two', 'three', 'four'];

const Shelf = ({ items }: { items: Item[] }) =>
{
  if (items.length === 0)
  {
    return (
      <ul className='shelf'>
        {EMPTY_BINS.map((bin, index) => (
          <li key={bin} className={index > 1 ? 'max-sm:hidden' : ''}>
            {index === 0
              ? (
                <button type='button' onClick={() => useDrafts.setState({ item: EMPTY_ITEM })} className='bin bin-empty cursor-pointer'>
                  <span className='bin-label font-semibold'>Add your first item</span>
                </button>
              )
              : <div className='bin bin-empty' />}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className='shelf'>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type='button'
            disabled={item.quantity === 0}
            onClick={() => useDrafts.setState({ sale: { id: item.id, quantity: '1' } })}
            className={`bin ${item.quantity === 0 ? 'bin-empty' : 'cursor-pointer'}`}
          >
            <span className='bin-stock' style={{ '--level': getStockLevel(item) } as CSSProperties} />
            <span className='bin-label'>
              <span className='line-clamp-2 font-semibold wrap-anywhere'>{item.name}</span>
              <span className='block text-muted'>{item.quantity === 0 ? 'Sold out' : `${item.quantity} left`}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Shelf;
