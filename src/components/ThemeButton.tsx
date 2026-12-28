'use client';

import Icon from './Icon';

const switchTheme = () =>
{
  const { dataset } = document.documentElement;

  dataset.theme = dataset.theme === 'dark' ? 'light' : 'dark';

  try
  {
    localStorage.setItem('theme', dataset.theme);
  }
  catch
  {
    return;
  }
};

const ThemeButton = () =>
{
  return (
    <button
      type='button'
      aria-label='Switch between light and dark theme'
      onClick={switchTheme}
      className='btn btn-circle btn-ghost'
    >
      <Icon icon='moon' className='size-6 dark:hidden' />
      <Icon icon='sun' className='size-6 not-dark:hidden' />
    </button>
  );
};

export default ThemeButton;
