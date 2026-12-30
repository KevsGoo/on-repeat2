export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[var(--or-rust)] focus:px-5 focus:py-3 focus:text-[14px] focus:uppercase focus:tracking-[0.42px] focus:text-[var(--or-paper-cream)]"
    >
      Saltar al contenido
    </a>
  );
}

export default SkipLink;
