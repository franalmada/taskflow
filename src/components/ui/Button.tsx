// src/components/ui/Button.tsx
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  type = 'button',
  className = ''
}: ButtonProps) => {
  const baseClasses = "px-4 py-2 rounded-lg font-medium transition-all duration-200";
  const variantClasses = variant === 'primary' 
    ? "bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg" 
    : "bg-gray-200 hover:bg-gray-300 text-gray-800";

  return (
    <button 
      type={type}
      className={`${baseClasses} ${variantClasses} ${className}`} 
      onClick={onClick}
    >
      {children}
    </button>
  );
};