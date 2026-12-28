'use client';

import Dialog from '../components/Dialog';
import Field from '../components/Field';
import formatMoney from '../components/money';
import { notify } from '../store/alerts';
import useDrafts from '../store/drafts';
import useInventory from '../store/inventory';
import { canSell } from '../store/math';
import useReady from '../store/useReady';

const SellDialog = () =>
{
  const isReady = useReady();
  const sale = useDrafts((state) => state.sale);
  const { items, sellItem } = useInventory();
  const item = items.find(({ id }) => id === sale?.id);

  if (!isReady || !sale || !item)
  {
    return null;
  }

  const quantity = Number(sale.quantity);

  const sell = () =>
  {
    sellItem(item.id, quantity);
    notify(`Sold ${quantity} ${item.name} for ${formatMoney(quantity * item.price)}`);
  };

  return (
    <Dialog
      title={`Sell ${item.name}`}
      action='Sell'
      onSubmit={sell}
      onClose={() => useDrafts.setState({ sale: null })}
    >
      <Field
        label={`Quantity, up to ${item.quantity}`}
        type='number'
        inputMode='numeric'
        min={1}
        max={item.quantity}
        value={sale.quantity}
        onChange={(value) => useDrafts.setState({ sale: { id: item.id, quantity: value } })}
      />
      <p aria-live='polite' className='mt-5 min-h-14 text-lg'>
        {canSell(item, quantity)
          ? <><strong>{formatMoney(quantity * item.price)}</strong> at {formatMoney(item.price)} each. {item.quantity - quantity} left after this sale.</>
          : <>Enter a whole number from 1 to {item.quantity}.</>}
      </p>
    </Dialog>
  );
};

export default SellDialog;
