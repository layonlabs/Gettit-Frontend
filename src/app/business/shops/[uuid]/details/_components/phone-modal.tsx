import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { OtpFields } from '@/components/auth/otp-fields';
import { TextField } from '@/components/shared/text-field';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { COUNTRY_CODE } from '@/constants/auth.constants';
import { usePhoneOtp } from '@/hooks/use-phone-otp';
import { shopsApi } from '@/lib/api/shops.api';
import { loadPhoneRules, toMobileDigits } from '@/lib/phone.utils';

interface PhoneModalProps {
  isOpen: boolean;
  shopUuid: string;
  onClose: () => void;
}

export function PhoneModal({ isOpen, shopUuid, onClose }: PhoneModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Change phone" subtitle="Customers and Gettit call this number." staysOnOutsideTap>
      <PhoneForm shopUuid={shopUuid} onClose={onClose} />
    </Modal>
  );
}

function PhoneForm({ shopUuid, onClose }: Omit<PhoneModalProps, 'isOpen'>) {
  const router = useRouter();
  const phoneOtp = usePhoneOtp({
    toastId: ToastId.SHOP_DETAILS,
    send: (phone) => shopsApi.sendPhoneOtp(shopUuid, phone),
    verify: (phone, otp) => shopsApi.changePhone(shopUuid, phone, otp),
    onVerified: () => {
      toast.success('Phone number changed.', { id: ToastId.SHOP_DETAILS });
      onClose();
      router.refresh();
    },
  });
  const { phone, error, isBusy, isBlocked, isOtpStep, changePhone, submitPhone, submitOtp } = phoneOtp;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (isOtpStep) submitOtp();
        else submitPhone();
      }}
      className="contents"
    >
      <ModalBody>
        {isOtpStep ? (
          <OtpFields phoneOtp={phoneOtp} />
        ) : (
          <TextField
            id="phone"
            label="New shop phone"
            required
            prefix={COUNTRY_CODE}
            type="tel"
            inputMode="numeric"
            autoComplete="off"
            placeholder="e.g. 9876543210"
            hint="We'll send an OTP to this number. Your login number stays the same."
            value={phone}
            error={error}
            onFocus={loadPhoneRules}
            onChange={(event) => changePhone(toMobileDigits(event.target.value))}
          />
        )}
      </ModalBody>
      <ModalFooter isBusy={isBusy} onCancel={onClose}>
        <Button type="submit" isBusy={isBusy} busyText={isOtpStep ? 'Checking…' : 'Sending OTP…'} disabled={!isOtpStep && isBlocked}>
          {isOtpStep ? 'Verify' : 'Send OTP'}
        </Button>
      </ModalFooter>
    </form>
  );
}
