import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import type { ReactNode } from 'react';
import Header from '../components/Header';
import Alerts from '../features/Alerts';
import ItemDialog from '../features/ItemDialog';
import SellDialog from '../features/SellDialog';
import './globals.css';

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-archivo' });

const RESTORE_THEME = 'try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch{}';

export const metadata: Metadata = {
  metadataBase: new URL('https://imbentaryonisherom.vercel.app'),
  title: { default: 'Imbentaryo ni Sherom', template: '%s | Imbentaryo ni Sherom' },
  description: 'Track stock, sales and expenses for any kind of item. Everything is saved in your browser.',
};

const Layout = ({ children }: { children: ReactNode }) =>
{
  return (
    <html lang='en' data-theme='dark' className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: RESTORE_THEME }} />
      </head>
      <body className='flex flex-col'>
        <Header />
        <main className='page-x flex-1 pt-10 pb-20 sm:pt-16'>{children}</main>
        <footer className='page-x pb-28 text-muted md:pb-10'>&copy; Sherom Granada</footer>
        <ItemDialog />
        <SellDialog />
        <Alerts />
      </body>
    </html>
  );
};

export default Layout;
