
import { useRef } from 'react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  length?: number;
}

export default function OtpInput({ value, onChange, length = 6 }: Props) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  function updateDigit(index: number, digit: string) {
    const next = value.padEnd(length, '').split('');
    next[index] = digit.slice(-1);
    onChange(next.join('').slice(0, length));

    if (digit && index < length - 1) {
      refs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, key: string) {
    if (key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
    if (key === 'ArrowLeft' && index > 0) refs.current[index - 1]?.focus();
    if (key === 'ArrowRight' && index < length - 1) refs.current[index + 1]?.focus();
  }

  function handlePaste(text: string) {
    const digits = text.replace(/\D/g, '').slice(0, length);
    onChange(digits);
    refs.current[Math.min(digits.length, length - 1)]?.focus();
  }

  return (
    <div className="otp-inputs">
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(el) => { refs.current[index] = el; }}
          className="otp-input"
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          value={value[index] || ''}
          onChange={(e) => updateDigit(index, e.target.value.replace(/\D/g, ''))}
          onKeyDown={(e) => handleKeyDown(index, e.key)}
          onPaste={(e) => {
            e.preventDefault();
            handlePaste(e.clipboardData.getData('text'));
          }}
          aria-label={`OTP digit ${index + 1}`}
        />
      ))}
    </div>
  );
}
