import clsx from 'clsx';
import { Container } from './Container';

const backgrounds = {
  white: 'bg-white',
  light: 'bg-gray-50',
  dark: 'bg-gray-900',
  gradient: 'bg-gradient-primary',
};

export function Section({
  className,
  children,
  background = 'white',
  containerClassName,
}) {
  return (
    <section className={clsx('section', backgrounds[background], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
} 