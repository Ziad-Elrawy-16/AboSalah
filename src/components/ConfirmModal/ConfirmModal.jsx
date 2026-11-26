import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from '@heroui/modal';

// HeroUI Modal handles Esc, focus trapping and the backdrop.
export default function ConfirmModal({ show, title, message, confirmText = 'تأكيد', busy, onConfirm, onCancel }) {
  return (
    <Modal isOpen={!!show} onClose={onCancel} placement="center" isDismissable={!busy}>
      <ModalContent>
        <ModalHeader>{title}</ModalHeader>
        <ModalBody><p>{message}</p></ModalBody>
        <ModalFooter>
          <button type="button" className="btn btn-outline btn-primary" onClick={onCancel} disabled={busy}>رجوع</button>
          <button type="button" className="btn btn-error text-white" onClick={onConfirm} disabled={busy}>{busy ? 'جاري التنفيذ...' : confirmText}</button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
