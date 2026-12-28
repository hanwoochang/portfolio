import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

interface EditableTextProps {
  value: string;
  onChange: (nextValue: string) => void;
  multiline?: boolean;
  rows?: number;
  className?: string;
  inputClassName?: string;
  placeholder?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  multiline = false,
  rows = 3,
  className = '',
  inputClassName = '',
  placeholder = '',
}) => {
  const { isEditMode } = usePortfolio();

  if (!isEditMode) {
    return <span className={className}>{value}</span>;
  }

  const baseEditClass =
    'w-full rounded-lg border border-dashed border-genians-amber/60 bg-console-bg/90 px-2 py-1 text-inherit font-inherit leading-inherit focus:border-genians-green focus:outline-none focus:ring-1 focus:ring-genians-green/60';

  if (multiline) {
    return (
      <textarea
        value={value}
        rows={rows}
        placeholder={placeholder}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseEditClass} resize-y ${inputClassName} ${className}`}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      onChange={(e) => onChange(e.target.value)}
      className={`${baseEditClass} ${inputClassName} ${className}`}
    />
  );
};
