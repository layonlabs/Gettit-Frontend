import { appConfig } from '@/config/app.config';

export function Logo() {
  return <span className="text-2xl font-semibold">{appConfig.name}</span>;
}
