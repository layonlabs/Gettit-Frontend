import { SettingsSkeleton } from '@/components/shared/page-skeletons';
import { ShopShell } from '../_components/shop-shell';

export default function SettingsLoading() {
  return (
    <ShopShell>
      <SettingsSkeleton />
    </ShopShell>
  );
}
