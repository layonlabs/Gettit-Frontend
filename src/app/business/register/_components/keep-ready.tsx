import { KEEP_READY } from '@/data/shops.data';

export function KeepReady() {
  return (
    <div className="mb-6 rounded-md bg-scene-sky px-4 py-3.5">
      <p className="font-semibold">Takes about 3 minutes. Keep ready:</p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-[15px]">
        {KEEP_READY.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-1.5">
            <Icon aria-hidden="true" className="size-4.5" />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
