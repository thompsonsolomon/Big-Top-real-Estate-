export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}) {
  const baseStyles = 'font-semibold transition-smooth rounded-md focus:outline-none';
  
  const variants = {
    primary: 'bg-accent text-background hover:bg-opacity-90',
    secondary: 'border border-border bg-transparent text-text-primary hover:bg-surface',
    minimal: 'text-accent hover:text-opacity-80',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
