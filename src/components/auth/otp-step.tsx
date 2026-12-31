import { Button } from '@/components/ui/button';
import type { PhoneOtp } from '@/types/auth.types';
import { OtpFields } from './otp-fields';

export function OtpStep({ phoneOtp }: { phoneOtp: PhoneOtp }) {
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        phoneOtp.submitOtp();
      }}
    >
      <h1 className="text-[26px] leading-tight font-semibold tracking-tight">Enter the OTP</h1>
      <OtpFields phoneOtp={phoneOtp}>
        <Button type="submit" isBusy={phoneOtp.isBusy} busyText="Checking…" className="mt-5 w-full">
          Verify
        </Button>
      </OtpFields>
    </form>
  );
}
