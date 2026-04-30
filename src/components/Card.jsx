export function Card({ children, className = '', hoverable = false }) {
  return (
    <div 
      className={`
        bg-surface border border-border rounded-xl p-6 
        ${hoverable ? 'hover-lift' : 'transition-smooth'}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
