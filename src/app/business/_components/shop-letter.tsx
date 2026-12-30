export function ShopLetter({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="dark grid size-9 shrink-0 place-items-center rounded-md bg-primary font-bold text-primary-foreground">
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
