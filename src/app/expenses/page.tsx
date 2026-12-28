import type { Metadata } from 'next';
import Expenses from '../../features/Expenses';

export const metadata: Metadata = { title: 'Expenses' };

const Page = () => <Expenses />;

export default Page;
