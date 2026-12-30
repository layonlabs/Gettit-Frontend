export function NoProducts({ text }: { text: string }) {
  return (
    <div className="mt-5 rounded-md border bg-card px-6 py-10 text-center text-card-foreground">
      <p className="text-lg font-semibold">No products yet</p>
      <p className="text-muted-foreground">{text}</p>
    </div>
  );
}
