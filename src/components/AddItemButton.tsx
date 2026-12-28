'use client';

import useDrafts, { EMPTY_ITEM } from '../store/drafts';

const AddItemButton = () =>
{
  return (
    <button type='button' onClick={() => useDrafts.setState({ item: EMPTY_ITEM })} className='btn btn-primary btn-lg'>
      Add item
    </button>
  );
};

export default AddItemButton;
