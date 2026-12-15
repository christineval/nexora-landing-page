export default function Brand({ compact = false, onDark = false }) {
  return (
    <a
      href="#home"
      aria-label="Nexora home"
      className={`inline-flex items-center gap-3 font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet ${
        onDark ? 'text-white' : 'text-ink'
      }`}
    >
      <span
        aria-hidden="true"
        className="flex size-10 items-center justify-center rounded-xl bg-violet text-[22px] leading-none text-white shadow-soft"
      >
        N
      </span>
      <span className={compact ? 'text-xl' : 'text-2xl'}>nexora</span>
    </a>
  );
}
