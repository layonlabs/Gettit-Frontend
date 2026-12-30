import { RegisterSkeleton } from '@/components/shared/page-skeletons';
import { ShopFormLayout } from '../_components/shop-form-layout';

export default function RegisterLoading() {
  return (
    <ShopFormLayout hasShop aside={null}>
      <RegisterSkeleton />
    </ShopFormLayout>
  );
}
