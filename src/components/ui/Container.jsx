import clsx from 'clsx';

export function Container({ className, children, as: Component = 'div' }) {
  return (
    <Component className={clsx('container mx-auto px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </Component>
  );
} 