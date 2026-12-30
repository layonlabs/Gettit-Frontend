import Link from 'next/link';
import { ShopFront } from '@/components/shared/shop-front';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { canFix } from '@/lib/my-shops';
import { showMobile } from '@/lib/phone.utils';
import type { MyShop, ShopDetails } from '@/types/shop.types';
import { NavyBox } from './navy-box';
import { RateCard } from './rate-card';

interface NextStepBoxProps {
  shop: MyShop;
  details: ShopDetails;
}

function findNextStep({ shop, details }: NextStepBoxProps) {
  if (shop.status === ShopStatus.REJECTED) {
    const action = canFix(shop) ? { label: 'Fix and send again', href: `${SHOP_PATHS.register}/${shop.uuid}` } : undefined;
    return { title: 'Fix this', text: details.rejectionReason, action };
  }
  if (!shop.hasPrices) {
    return {
      title: 'Add your prices',
      text: "Printing, binding and lamination. Leave out anything you don't offer.",
      action: { label: 'Add prices', href: `${SHOP_PATHS.shops}/${shop.uuid}/products` },
      hasRateCard: true,
    };
  }
  return { title: "We'll call you", text: `On ${showMobile(details.phone)}. You have nothing to do now.` };
}

export function NextStepBox({ shop, details }: NextStepBoxProps) {
  const { title, text, action, hasRateCard } = findNextStep({ shop, details });

  return (
    <NavyBox picture={hasRateCard ? <RateCard name={shop.name} /> : <ShopFront name={shop.name} status={shop.status} className="h-40 w-full sm:h-auto sm:min-h-64" />}>
      <p className="text-[15px] text-muted-foreground">Your next step</p>
      <h2 className="mt-1 text-[28px] leading-tight font-semibold tracking-tight lg:text-[40px]">{title}</h2>
      <p className="mt-2 max-w-sm wrap-anywhere text-muted-foreground lg:text-[17px]">{text}</p>
      {action && (
        <Link href={action.href} className={buttonStyle('primary', 'mt-5 w-full sm:w-auto')}>
          {action.label}
        </Link>
      )}
    </NavyBox>
  );
}
