const formatter = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });

const formatMoney = (amount: number) => formatter.format(amount);

export default formatMoney;
