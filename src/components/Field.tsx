import type { InputHTMLAttributes } from 'react';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> & {
  label: string;
  onChange: (value: string) => void;
};

const Field = ({ label, onChange, className = '', ...props }: Props) =>
{
  return (
    <label className={`block ${className}`}>
      <span className='mb-1.5 block font-semibold'>{label}</span>
      <input
        required
        autoComplete='off'
        {...(props.type === 'number' ? { min: 0, max: 999999999 } : { maxLength: 80, pattern: '.*\\S.*', title: 'Enter some text' })}
        {...props}
        onChange={(event) => onChange(event.target.value)}
        className='input input-lg w-full border-secondary'
      />
    </label>
  );
};

export default Field;
