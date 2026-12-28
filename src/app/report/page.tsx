import type { Metadata } from 'next';
import Report from '../../features/Report';

export const metadata: Metadata = { title: 'Report' };

const Page = () => <Report />;

export default Page;
