'use client';

import type { FormEvent } from 'react';
import Field from '../components/Field';
import formatMoney from '../components/money';
import useAlerts, { notify } from '../store/alerts';
import useDrafts, { EMPTY_EXPENSE } from '../store/drafts';
import useInventory from '../store/inventory';
import { getTotals } from '../store/math';
import type { Expense } from '../store/types';
import useReady from '../store/useReady';

const Expenses = () =>
{
  const isReady = useReady();
  const draft = useDrafts((state) => state.expense);
  const { items, expenses, addExpense, deleteExpense } = useInventory();

  const submit = (event: FormEvent) =>
  {
    event.preventDefault();
    addExpense(draft.name.trim(), Number(draft.amount));
    useDrafts.setState({ expense: EMPTY_EXPENSE });
    notify(`Added ${draft.name.trim()}`);
  };

  const remove = ({ id, name, amount }: Expense) => useAlerts.setState({
    confirmation: {
      title: `Delete ${name}?`,
      text: `${formatMoney(amount)} is removed from your expenses.`,
      onConfirm: () =>
      {
        deleteExpense(id);
        notify(`Deleted ${name}`);
      },
    },
  });

  return (
    <>
      <h1 className='title'>Expenses</h1>
      <div className='mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20'>
        <form onSubmit={submit} className='grid gap-5'>
          <Field
            label='Name'
            value={draft.name}
            onChange={(name) => useDrafts.setState({ expense: { ...draft, name } })}
          />
          <Field
            label='Amount (₱)'
            type='number'
            step='0.01'
            inputMode='decimal'
            value={draft.amount}
            onChange={(amount) => useDrafts.setState({ expense: { ...draft, amount } })}
          />
          <button type='submit' className='btn btn-primary btn-lg justify-self-start'>Add expense</button>
        </form>
        <section aria-label='Expense list' className='min-h-72 text-lg'>
          {isReady && expenses.length === 0 && (
            <p className='text-xl text-muted'>No expenses yet.</p>
          )}
          {isReady && expenses.length > 0 && (
            <>
              <ul>
                {expenses.map((expense) => (
                  <li key={expense.id} className='flex items-center gap-4 border-b border-base-300 py-2'>
                    <span className='mr-auto min-w-0 wrap-anywhere'>{expense.name}</span>
                    <span className='font-semibold tabular-nums'>{formatMoney(expense.amount)}</span>
                    <button type='button' aria-label={`Delete ${expense.name}`} onClick={() => remove(expense)} className='btn btn-ghost text-error'>
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
              <p className='flex justify-between gap-4 border-t-3 border-secondary py-3 text-2xl font-bold tabular-nums'>
                <span>Total</span>
                <span className='min-w-0 wrap-anywhere'>{formatMoney(getTotals(items, expenses).expenses)}</span>
              </p>
            </>
          )}
        </section>
      </div>
    </>
  );
};

export default Expenses;
