// src/components/ui/Input.tsx
interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}

// ... imports y tipos

export const Input = ({ 
  value, 
  onChange, 
  placeholder = '', 
  type = 'text',
  className = ''
}: InputProps) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                 transition-colors dark:bg-gray-700 dark:text-white ${className}`}
    />
  );
};