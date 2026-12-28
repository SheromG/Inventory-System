'use client';

import Dialog from '../components/Dialog';
import Field from '../components/Field';
import useDrafts, { type ItemDraft } from '../store/drafts';
import useAlerts, { notify } from '../store/alerts';
import useInventory from '../store/inventory';
import useReady from '../store/useReady';

const ItemDialog = () =>
{
  const isReady = useReady();
  const draft = useDrafts((state) => state.item);
  const { items, saveItem, deleteItem } = useInventory();

  if (!isReady || !draft)
  {
    return null;
  }

  const change = (field: keyof ItemDraft) => (value: string) =>
    useDrafts.setState({ item: { ...draft, [field]: value } });

  const close = () => useDrafts.setState({ item: null });

  const save = () =>
  {
    const name = draft.name.trim();

    saveItem(draft.id, {
      name,
      category: draft.category.trim(),
      cost: Number(draft.cost),
      price: Number(draft.price),
      quantity: Number(draft.quantity),
    });
    notify(`${draft.id ? 'Saved' : 'Added'} ${name}`);
  };

  const remove = (id: string) =>
  {
    const name = items.find((item) => item.id === id)?.name ?? draft.name;

    useAlerts.setState({
      confirmation: {
        title: `Delete ${name}?`,
        text: 'Its sales are removed from the report too.',
        onConfirm: () =>
        {
          deleteItem(id);
          close();
          notify(`Deleted ${name}`);
        },
      },
    });
  };

  return (
    <Dialog
      title={draft.id ? 'Edit item' : 'Add item'}
      action={draft.id ? 'Save item' : 'Add item'}
      onSubmit={save}
      onClose={close}
      extra={draft.id && (
        <button type='button' onClick={() => draft.id && remove(draft.id)} className='btn btn-ghost btn-lg mr-auto text-error'>Delete item</button>
      )}
    >
      <div className='grid grid-cols-2 gap-5'>
        <Field label='Name' value={draft.name} onChange={change('name')} className='col-span-2' />
        <Field label='Category' value={draft.category} onChange={change('category')} list='categories' className='col-span-2 sm:col-span-1' />
        <Field label='Quantity in stock' type='number' inputMode='numeric' value={draft.quantity} onChange={change('quantity')} className='col-span-2 sm:col-span-1' />
        <Field label='Cost each (₱)' type='number' step='0.01' inputMode='decimal' value={draft.cost} onChange={change('cost')} />
        <Field label='Price each (₱)' type='number' step='0.01' inputMode='decimal' value={draft.price} onChange={change('price')} />
      </div>
      <datalist id='categories'>
        {[...new Set(items.map((item) => item.category))].map((category) => <option key={category} value={category} />)}
      </datalist>
    </Dialog>
  );
};

export default ItemDialog;
