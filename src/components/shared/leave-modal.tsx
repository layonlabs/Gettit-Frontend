import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import type { useLeaveGuard } from '@/hooks/use-leave-guard';

interface LeaveModalProps {
  guard: ReturnType<typeof useLeaveGuard>;
  subtitle: string;
  text: string;
}

export function LeaveModal({ guard, subtitle, text }: LeaveModalProps) {
  return (
    <Modal isOpen={guard.isAsking} onClose={guard.stay} title="Leave without saving?" subtitle={subtitle}>
      <ModalBody>
        <p>{text}</p>
      </ModalBody>
      <ModalFooter cancelText="Leave" onCancel={guard.leave}>
        <Button onClick={guard.stay}>Stay here</Button>
      </ModalFooter>
    </Modal>
  );
}
