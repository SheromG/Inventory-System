'use client';

import formatMoney from '../components/money';
import useInventory from '../store/inventory';
import { getBestSellers, getTotals } from '../store/math';
import useReady from '../store/useReady';

const Report = () =>
{
  const isReady = useReady();
  const { items, expenses } = useInventory();
  const totals = getTotals(items, expenses);
  const bestSellers = getBestSellers(items);

  const statement = [
    { name: 'Revenue', amount: totals.revenue },
    { name: 'Cost of items sold', amount: -totals.costOfSold + 0 },
    { name: 'Gross income', amount: totals.grossIncome, isResult: true },
    { name: 'Expenses', amount: -totals.expenses + 0 },
    { name: 'Net income', amount: totals.netIncome, isResult: true },
  ];

  return (
    <>
      <h1 className='title'>Report</h1>
      <div className='mt-10 grid min-h-96 items-start gap-14 lg:grid-cols-2 lg:gap-20'>
        {isReady && (
          <>
            <section>
              <h2 className='mb-4 text-2xl font-bold tracking-tight'>Income</h2>
              <dl className='tabular-nums'>
                {statement.map(({ name, amount, isResult }) => (
                  <div
                    key={name}
                    className={`flex flex-wrap justify-between gap-x-6 py-3 ${isResult ? 'mb-4 border-t-3 border-secondary text-2xl font-bold' : 'text-lg'}`}
                  >
                    <dt>{name}</dt>
                    <dd>{formatMoney(amount)}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className='mb-4 text-2xl font-bold tracking-tight'>Best sellers</h2>
              {bestSellers.length === 0
                ? <p className='text-xl text-muted'>No sales yet.</p>
                : (
                  <table className='w-full text-left text-lg tabular-nums'>
                    <thead className='text-muted'>
                      <tr>
                        <th scope='col' className='py-2 font-normal'>Item</th>
                        <th scope='col' className='px-4 py-2 text-right font-normal'>Sold</th>
                        <th scope='col' className='py-2 text-right font-normal'>Revenue</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bestSellers.map((item) => (
                        <tr key={item.id} className='border-t border-base-300'>
                          <th scope='row' className='py-3 font-semibold wrap-anywhere'>{item.name}</th>
                          <td className='px-4 py-3 text-right'>{item.sold.toLocaleString('en-PH')}</td>
                          <td className='py-3 text-right'>{formatMoney(item.revenue)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
            </section>
          </>
        )}
      </div>
    </>
  );
};

export default Report;
