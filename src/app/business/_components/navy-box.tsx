interface NavyBoxProps {
  label?: string;
  picture: React.ReactNode;
  children: React.ReactNode;
}

export function NavyBox({ label, picture, children }: NavyBoxProps) {
  return (
    <section aria-label={label} className="flex flex-col-reverse overflow-hidden rounded-md bg-banner sm:flex-row">
      <div className="dark flex min-w-0 flex-1 flex-col items-start justify-center p-5 text-foreground sm:p-8 lg:p-10">{children}</div>
      <div className="flex shrink-0 sm:w-1/2">{picture}</div>
    </section>
  );
}
