'use client';

import { useEffect } from 'react';
import Dialog from '../components/Dialog';
import useAlerts from '../store/alerts';

const MESSAGE_TIME = 4000;

const Alerts = () =>
{
  const { message, confirmation } = useAlerts();

  useEffect(() =>
  {
    const timer = setTimeout(() => useAlerts.setState({ message: null }), MESSAGE_TIME);

    return () => clearTimeout(timer);
  }, [message]);

  return (
    <>
      <div role='status' className='toast toast-center pointer-events-none z-30 w-full max-w-sm whitespace-normal max-md:bottom-18 md:toast-end'>
        {message && <p className='alert alert-success text-base wrap-anywhere'>{message.text}</p>}
      </div>
      {confirmation && (
        <Dialog
          title={confirmation.title}
          action='Delete'
          isDanger
          onSubmit={confirmation.onConfirm}
          onClose={() => useAlerts.setState({ confirmation: null })}
        >
          <p className='text-lg'>{confirmation.text}</p>
        </Dialog>
      )}
    </>
  );
};

export default Alerts;
