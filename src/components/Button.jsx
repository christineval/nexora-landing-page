import { ArrowUpRight } from 'lucide-react';

const variants = {
  primary: 'bg-violet text-white shadow-soft hover:bg-violetdark focus-visible:ring-violet',
  primaryLight: 'bg-white text-violet shadow-soft hover:bg-lilac focus-visible:ring-white',
  secondary: 'border border-line bg-white text-ink hover:bg-lilac focus-visible:ring-violet',
  secondaryDark:
    'border border-white/40 bg-white/10 text-white hover:bg-white/20 focus-visible:ring-white',
};
const baseStyles =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  withArrow = false,
  className = '',
  ...props
}) {
  const buttonClassName = `${baseStyles} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {withArrow && <ArrowUpRight aria-hidden="true" size={17} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={buttonClassName} onClick={onClick} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={buttonClassName} onClick={onClick} {...props}>
      {content}
    </button>
  );
}
