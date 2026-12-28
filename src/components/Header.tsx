'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import logo from '../app/icon.png';
import ThemeButton from './ThemeButton';

const PAGES = [
  { path: '/', name: 'Shelf' },
  { path: '/inventory', name: 'Inventory' },
  { path: '/expenses', name: 'Expenses' },
  { path: '/report', name: 'Report' },
];

const Header = () =>
{
  const pathname = usePathname();

  return (
    <header className='page-x flex items-center gap-4 pt-5'>
      <Link href='/' className='mr-auto flex items-center gap-3 text-lg font-semibold'>
        <Image src={logo} alt='' width={48} height={48} preload />
        <span className={pathname === '/' ? 'sr-only' : ''}>Imbentaryo ni Sherom</span>
      </Link>
      <nav
        aria-label='Pages'
        className='z-20 max-md:fixed max-md:inset-x-3 max-md:bottom-3 max-md:rounded-box max-md:border max-md:border-base-300 max-md:bg-base-200'
      >
        <ul className='flex justify-between md:gap-2'>
          {PAGES.map(({ path, name }) => (
            <li key={path}>
              <Link
                href={path}
                aria-current={pathname === path ? 'page' : undefined}
                className='block px-3 py-3 decoration-3 underline-offset-8 hover:underline aria-[current=page]:font-bold aria-[current=page]:underline'
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ThemeButton />
    </header>
  );
};

export default Header;
