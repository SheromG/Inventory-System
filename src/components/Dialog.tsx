'use client';

import { type ReactNode, useEffect, useId, useRef } from 'react';

type Props = {
  title: string;
  action: string;
  isDanger?: boolean;
  extra?: ReactNode;
  children: ReactNode;
  onSubmit: () => void;
  onClose: () => void;
};

const Dialog = ({ title, action, isDanger, extra, children, onSubmit, onClose }: Props) =>
{
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => dialog.current?.showModal(), []);

  return (
    <dialog ref={dialog} aria-labelledby={titleId} onClose={onClose} className='modal modal-bottom sm:modal-middle'>
      <form method='dialog' onSubmit={onSubmit} className='modal-box border border-base-300 bg-base-100 sm:max-w-xl sm:p-8'>
        <h2 id={titleId} className='mb-6 text-3xl font-bold tracking-tight wrap-anywhere'>{title}</h2>
        {children}
        <div className='mt-8 flex flex-wrap justify-end gap-3'>
          {extra}
          <button type='button' onClick={() => dialog.current?.close()} className='btn btn-ghost btn-lg'>Cancel</button>
          <button type='submit' className={`btn btn-lg ${isDanger ? 'btn-error' : 'btn-primary'}`}>{action}</button>
        </div>
      </form>
    </dialog>
  );
};

export default Dialog;
