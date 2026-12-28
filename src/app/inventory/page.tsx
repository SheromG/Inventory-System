import type { Metadata } from 'next';
import Inventory from '../../features/Inventory';

export const metadata: Metadata = { title: 'Inventory' };

const Page = () => <Inventory />;

export default Page;
