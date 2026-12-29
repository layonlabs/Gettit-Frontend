import { HOW_IT_WORKS_STEPS } from '@/data/how-it-works.data';

export function HowItWorksSection() {
  return (
    <section aria-labelledby="how-it-works" className="bg-muted">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <h2 id="how-it-works" className="text-3xl font-semibold tracking-tight">
          How it works
        </h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {HOW_IT_WORKS_STEPS.map(({ icon: Icon, title, text, label }, index) => (
            <li key={title} className="flex gap-4 md:block">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <Icon aria-hidden="true" className="size-5.5" />
              </span>
              <div>
                <h3 className="text-xl font-semibold md:mt-5">
                  {index + 1}. {title}
                </h3>
                <p className="mt-1.5 max-w-sm text-muted-foreground">{text}</p>
                {label && <p className="mt-3 inline-block rounded-full bg-scene-sky px-3 py-1 text-sm font-medium">{label}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
